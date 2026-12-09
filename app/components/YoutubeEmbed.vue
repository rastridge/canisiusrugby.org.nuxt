<!-- Replaces vue-youtube-embed's <youtube>. -->
<script setup>
const props = defineProps({
	videoId: { type: String, required: true },
	playerVars: { type: Object, default: () => ({}) },
})
const src = computed(() => {
	const qs = new URLSearchParams(props.playerVars).toString()
	return `https://www.youtube.com/embed/${props.videoId}${qs ? '?' + qs : ''}`
})
</script>

<template>
	<div class="ratio ratio-16x9">
		<iframe
			:src="src"
			title="YouTube video"
			allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
			allowfullscreen
		></iframe>
	</div>
</template>
