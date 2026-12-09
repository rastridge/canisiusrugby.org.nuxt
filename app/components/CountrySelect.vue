<!-- Replaces vue-country-region-select's <country-select>. v-model is the
     2-letter country code (e.g. "US"). -->
<script setup>
import { allCountries } from 'country-region-data'

const model = defineModel({ type: String, default: '' })
const props = defineProps({
	topCountry: { type: String, default: '' },
	placeholder: { type: String, default: 'Select Country' },
})

const countries = computed(() => {
	const list = allCountries.map(([name, code]) => ({ name, code }))
	if (!props.topCountry) return list
	const top = list.find((c) => c.code === props.topCountry)
	return top ? [top, ...list.filter((c) => c !== top)] : list
})
</script>

<template>
	<select v-model="model" class="form-select">
		<option value="">{{ placeholder }}</option>
		<option v-for="c in countries" :key="c.code" :value="c.code">{{ c.name }}</option>
	</select>
</template>
