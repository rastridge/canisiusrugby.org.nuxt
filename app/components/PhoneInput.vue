<!-- Replaces maz-ui's MazPhoneNumberInput. Emits `update` with
     { isValid, e164, formattedNumber, countryCode } on every change. -->
<script setup>
import { parsePhoneNumberFromString } from 'libphonenumber-js'

const props = defineProps({
	defaultPhoneNumber: { type: String, default: '' },
	defaultCountryCode: { type: String, default: 'US' },
	hint: { type: String, default: '' },
})
const emit = defineEmits(['update'])

const value = ref(props.defaultPhoneNumber || '')
watch(
	() => props.defaultPhoneNumber,
	(v) => {
		// only take a new value from the parent when it is a different number
		// (the parent usually echoes back our own e164 output)
		if (v && parse(v).e164 !== parse(value.value).e164) value.value = v
	}
)

function parse(v) {
	const p = v ? parsePhoneNumberFromString(v, props.defaultCountryCode) : undefined
	return {
		isValid: !!p?.isValid(),
		e164: p?.number || '',
		formattedNumber: p?.formatInternational() || v,
		countryCode: p?.country || props.defaultCountryCode,
	}
}

watch(value, (v) => emit('update', parse(v)))
onMounted(() => {
	if (value.value) emit('update', parse(value.value))
})
const display = computed(() => {
	const p = parse(value.value)
	return p.isValid ? parsePhoneNumberFromString(p.e164).formatNational() : ''
})
</script>

<template>
	<div>
		<input v-model.trim="value" type="tel" class="form-control" :placeholder="hint || 'Phone number'" />
		<small v-if="display" class="form-text text-muted">{{ display }}</small>
	</div>
</template>
