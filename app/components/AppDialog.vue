<!-- Global button dialog driven by useDialog() (replaces vue-js-modal's v-dialog). -->
<script setup>
const { state, hide } = useDialog()
const open = computed({
	get: () => state.value.open,
	set: (v) => {
		if (!v) hide()
	},
})
</script>

<template>
	<BModal v-model="open" :title="state.title" centered>
		<div v-if="state.text" v-html="state.text"></div>
		<template #footer>
			<BButton
				v-for="(b, i) in state.buttons"
				:key="i"
				:variant="b.default ? 'primary' : 'secondary'"
				@click="b.handler ? b.handler() : hide()"
			>
				{{ b.title }}
			</BButton>
		</template>
	</BModal>
</template>
