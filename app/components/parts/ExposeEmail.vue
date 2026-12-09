<template>
	<div>
		<span v-if="!hover" style="color: #00c" @mouseover="hover = true">Send Email</span>
		<span v-else @mouseleave="hover = false"><a :href="'mailto:' + email">{{ email }}</a></span>
	</div>
</template>

<script setup>
defineProps({
	email: { type: String, default: '', required: true },
})
const hover = ref(false)
</script>
