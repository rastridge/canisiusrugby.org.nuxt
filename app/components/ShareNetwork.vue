<!-- Minimal replacement for vue-social-sharing's <ShareNetwork> (facebook). -->
<script setup>
const props = defineProps({
	network: { type: String, default: 'facebook' },
	url: { type: String, required: true },
	title: { type: String, default: '' },
	quote: { type: String, default: '' },
})
const href = computed(() => {
	const u = encodeURIComponent(props.url)
	if (props.network === 'twitter') {
		return `https://twitter.com/intent/tweet?url=${u}&text=${encodeURIComponent(props.title)}`
	}
	return `https://www.facebook.com/sharer/sharer.php?u=${u}&quote=${encodeURIComponent(props.quote)}`
})
</script>

<template>
	<a :href="href" target="_blank" rel="noopener" :title="title"><slot /></a>
</template>
