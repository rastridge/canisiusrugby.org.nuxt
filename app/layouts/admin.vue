<template>
	<div id="adminhome">
		<BOffcanvas v-model="menuOpen" title="CRC Admin Menu" shadow>
			<div class="px-3 py-2">
				<BNav vertical class="w-35">
					<BNavItem v-for="item in menu" :key="item.to" :to="item.to" @click="menuOpen = false">
						{{ item.label }}
					</BNavItem>
					<BNavItem to="/admin/users/userlogout" @click="menuOpen = false">Log out</BNavItem>
				</BNav>
			</div>
		</BOffcanvas>

		<div class="content-area">
			<BButton variant="outline-primary" @click="menuOpen = true">Admin Menu</BButton>

			<!-- Content start here -->
			<slot />
			<!-- Content end here -->
		</div>
	</div>
</template>

<script setup>
const menuOpen = ref(false)

// [app permission name, route, label]; hidden in the Nuxt 2 menu as well:
// clubhouse, member_info, sponsors, supporting_accounts
const items = [
	['contributions', '/admin/contributions', 'Contributions'],
	['content', '/admin/content', 'Custom Pages'],
	['archive', '/admin/archive', 'Document Archive'],
	['accounts/men', '/admin/accounts/men', 'Members'],
	['news', '/admin/news', 'News'],
	['newsletters', '/admin/newsletters', 'Newsletters'],
	['payments', '/admin/payments', 'Payments'],
	['game_player_stats', '/admin/game_player_stats', 'Stats'],
	['sms', '/admin/sms', 'Text Msgs'],
	['users', '/admin/users', 'Admin Users'],
	['videos', '/admin/videos', 'Videos'],
	['votes', '/admin/votes', 'Votes'],
]

const auth = useAuthStore()
const menu = computed(() => {
	const perms = auth.user?.perms || []
	return items
		.filter(([app]) => perms.find((p) => p.admin_app_name === app)?.admin_perm)
		.map(([, to, label]) => ({ to, label }))
})

useHead({
	title: 'Canisius College Rugby Club Admin',
	bodyAttrs: { class: 'admin-body' },
})
</script>

<style lang="scss" scoped>
@import '~/assets/scss/admin.scss';
</style>
