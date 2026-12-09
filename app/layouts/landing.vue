<!-- Home page layout: header and menu only (the Nuxt 2 version rendered no page content). -->
<template>
	<div id="default">
		<div class="container-fluid">
			<SiteHeader labels />
			<MainMenu videos />
		</div>
	</div>
</template>

<script setup>
useHead({
	title: 'Welcome to the Canisius College Rugby Club',
	bodyAttrs: { class: 'frontend-body' },
})
</script>

<style lang="scss">
@import '~/assets/scss/frontend.scss';
</style>
