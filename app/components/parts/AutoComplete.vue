<template>
	<div id="auto" ref="root">
		<div class="autocomplete">
			<input
				v-model="search"
				type="text"
				@input="onChange"
				@keyup.down="onArrowDown"
				@keyup.up="onArrowUp"
				@keyup.enter="onEnter"
				autocomplete="off"
			/>
			<ul
				v-show="isOpen"
				id="autocomplete-results"
				class="autocomplete-results"
			>
				<li v-if="isLoading" class="loading">Loading results...</li>
				<li
					v-for="(result, i) in results"
					v-else
					:key="i"
					class="autocomplete-result"
					:class="[
						{ 'is-active': i === arrowCounter },
						{ 'autocomplete-result-dark': dark },
					]"
					@click="setResult(result)"
				>
					{{ result.member_lastname }}, {{ result.member_firstname }}
				</li>
			</ul>
		</div>
	</div>
</template>

<script setup>
// Member name typeahead. Emits `setId` with the chosen member's id
// (0 when the search box is cleared) and `input` with the search text.
const props = defineProps({
	items: { type: Array, default: () => [] },
	isAsync: { type: Boolean, default: false },
	dark: { type: Boolean, default: false },
	init: { type: String, default: '' },
})
const emit = defineEmits(['input', 'setId'])

const root = ref(null)
const isOpen = ref(false)
const results = ref([])
const search = ref(props.init.length > 2 ? props.init : '')
const isLoading = ref(false)
const arrowCounter = ref(0)

watch(
	() => props.items,
	(val, oldValue) => {
		if (val.length !== (oldValue?.length ?? -1)) {
			results.value = val
			isLoading.value = false
		}
	}
)
watch(
	() => props.init,
	(val) => {
		search.value = val
	}
)
watch(search, (val) => {
	if (!val.length) emit('setId', 0)
})

function onChange() {
	emit('input', search.value)
	if (props.isAsync) {
		isLoading.value = true
	} else {
		filterResults()
		isOpen.value = true
	}
}
function filterResults() {
	const term = search.value.toLowerCase()
	results.value = props.items.filter((item) => item.member_lastname.toLowerCase().startsWith(term))
}
function setResult(result) {
	search.value = result.member_lastname + ', ' + result.member_firstname
	isOpen.value = false
	emit('setId', result.id)
}
function onArrowDown() {
	if (arrowCounter.value < results.value.length) arrowCounter.value++
}
function onArrowUp() {
	if (arrowCounter.value > 0) arrowCounter.value--
}
function onEnter() {
	const result = results.value[arrowCounter.value]
	if (result) setResult(result)
	isOpen.value = false
	arrowCounter.value = -1
}
function handleClickOutside(evt) {
	if (root.value && !root.value.contains(evt.target)) {
		isOpen.value = false
		arrowCounter.value = -1
	}
}
onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))
</script>

<style lang="scss" scoped>
.autocomplete-results {
	padding: 0;
	margin: 0;
	border: 1px solid #cccccc;
	height: 120px;
	overflow: auto;
	width: 100%;
}

.autocomplete-result,
.autocomplete-result-dark {
	list-style: none;
	text-align: left;
	padding: 4px 2px;
	cursor: pointer;
	color: rgb(0, 0, 0);
}
.autocomplete-result-dark {
	color: rgb(255, 255, 255);
}

.autocomplete-result:hover {
	background-color: gray;
	color: white;
}
</style>
