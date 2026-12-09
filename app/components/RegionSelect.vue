<!-- Replaces vue-country-region-select's <region-select>. v-model is the
     region short code (e.g. "NY") for the given country code. -->
<script setup>
import { allCountries } from 'country-region-data'

const model = defineModel({ type: String, default: '' })
const props = defineProps({
	country: { type: String, default: '' },
	placeholder: { type: String, default: 'Select Region' },
})

const regions = computed(() => {
	const entry = allCountries.find(([, code]) => code === props.country)
	return entry ? entry[2].map(([name, code]) => ({ name, code: code || name })) : []
})
</script>

<template>
	<select v-model="model" class="form-select">
		<option value="">{{ placeholder }}</option>
		<option v-for="r in regions" :key="r.code" :value="r.code">{{ r.name }}</option>
	</select>
</template>
