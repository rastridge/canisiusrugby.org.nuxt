<!-- Replaces bootstrap-vue's <b-form-datepicker>. Accepts a Date, ISO string
     or 'YYYY-MM-DD' and emits 'YYYY-MM-DD' (the same value b-form-datepicker
     produced). -->
<script setup>
import moment from 'moment'

const model = defineModel({ type: [String, Date], default: '' })

const value = computed({
	get: () => (model.value ? moment(model.value).format('YYYY-MM-DD') : ''),
	set: (v) => {
		model.value = v
	},
})
</script>

<template>
	<input v-model="value" type="date" class="form-control" />
</template>
