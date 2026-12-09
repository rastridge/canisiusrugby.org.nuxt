<!-- Replaces jw-vue-pagination. Emits `changePage` with the items on the
     current page whenever the page or the item list changes. -->
<script setup>
const props = defineProps({
	items: { type: Array, required: true },
	pageSize: { type: Number, default: 10 },
	maxPages: { type: Number, default: 10 },
	initialPage: { type: Number, default: 1 },
})
const emit = defineEmits(['changePage'])

const page = ref(props.initialPage)
const totalPages = computed(() => Math.max(1, Math.ceil(props.items.length / props.pageSize)))

const pages = computed(() => {
	const total = totalPages.value
	let start = 1
	let end = total
	if (total > props.maxPages) {
		const before = Math.floor(props.maxPages / 2)
		const after = Math.ceil(props.maxPages / 2) - 1
		if (page.value <= before) {
			end = props.maxPages
		} else if (page.value + after >= total) {
			start = total - props.maxPages + 1
		} else {
			start = page.value - before
			end = page.value + after
		}
	}
	return Array.from({ length: end - start + 1 }, (_, i) => start + i)
})

function setPage(p) {
	page.value = Math.min(Math.max(1, p), totalPages.value)
	const start = (page.value - 1) * props.pageSize
	emit('changePage', props.items.slice(start, start + props.pageSize))
}

watch(
	() => props.items,
	() => setPage(props.initialPage),
	{ immediate: true }
)
</script>

<template>
	<ul v-if="items.length" class="pagination justify-content-center flex-wrap">
		<li class="page-item" :class="{ disabled: page === 1 }">
			<a class="page-link" href="#" @click.prevent="setPage(1)">First</a>
		</li>
		<li class="page-item" :class="{ disabled: page === 1 }">
			<a class="page-link" href="#" @click.prevent="setPage(page - 1)">Previous</a>
		</li>
		<li v-for="p in pages" :key="p" class="page-item" :class="{ active: page === p }">
			<a class="page-link" href="#" @click.prevent="setPage(p)">{{ p }}</a>
		</li>
		<li class="page-item" :class="{ disabled: page === totalPages }">
			<a class="page-link" href="#" @click.prevent="setPage(page + 1)">Next</a>
		</li>
		<li class="page-item" :class="{ disabled: page === totalPages }">
			<a class="page-link" href="#" @click.prevent="setPage(totalPages)">Last</a>
		</li>
	</ul>
</template>
