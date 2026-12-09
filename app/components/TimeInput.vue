<!-- Replaces bootstrap-vue's <b-form-timepicker>. v-model is 'HH:mm:ss'. -->
<script setup>
const model = defineModel({ type: String, default: '' })

const value = computed({
	get: () => (model.value ? model.value.slice(0, 5) : ''),
	set: (v) => {
		model.value = v ? `${v}:00` : ''
	},
})
</script>

<template>
	<input v-model="value" type="time" class="form-control" />
</template>
