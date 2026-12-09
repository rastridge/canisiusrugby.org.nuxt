<template>
	<div class="logout"></div>
</template>

<script setup>
// logout() clears the saved login and navigates to '/'
useAuthStore().logout()
</script>
