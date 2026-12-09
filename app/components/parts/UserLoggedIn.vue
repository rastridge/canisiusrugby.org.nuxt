<template>
	<div class="userloggedin">
		<h3 class="sub-headline">Logged in as {{ auth.user?.admin_user_name }}</h3>
	</div>
</template>

<script setup>
const auth = useAuthStore()
</script>

<style lang="scss" scoped>
@import '~/assets/scss/admin.scss';
.userloggedin {
	margin-bottom: 1rem;
}
</style>
