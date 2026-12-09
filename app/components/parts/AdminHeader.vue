<template>
	<div class="adminheader">
		<div class="row">
			<div class="col-sm-12">
				<p class="headline">{{ title }}</p>
			</div>
		</div>
		<div class="row">
			<div class="col-sm-12">
				<UserLoggedIn />
			</div>
		</div>
	</div>
</template>

<script setup>
defineProps({
	title: { type: String, default: '', required: true },
})
</script>

<style lang="scss" scoped>
@import '~/assets/scss/admin.scss';
</style>
