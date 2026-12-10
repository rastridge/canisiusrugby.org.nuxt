<!-- Public site menu shared by the default and landing layouts. -->
<template>
	<BNavbar toggleable="md" class="navbar-main">
		<BNavbarToggle target="nav-collapse" />
		<BCollapse id="nav-collapse" is-nav>
			<BNavbarNav style="margin: auto">
				<!-- About -->
				<BNavItemDropdown text="About">
					<BDropdownItem
						v-for="item in content"
						:key="item.id"
						:to="'/content/' + item.id"
					>
						{{ item.content_name }}
					</BDropdownItem>
					<BDropdownItem to="/members/officers">Officers</BDropdownItem>
					<BDropdownItem to="/members">Members</BDropdownItem>
					<BDropdownItem to="/payments" title="payments to the club"
						>Payments</BDropdownItem
					>
					<BDropdownItem to="/admin/loginpage">Login</BDropdownItem>
				</BNavItemDropdown>
				&nbsp; &nbsp;

				<!-- News -->
				<BNavItemDropdown text="News">
					<BDropdownItem to="/news">News</BDropdownItem>
					<BDropdownItem to="/contributions" title="Current, past, howto"
						>Contributions</BDropdownItem
					>
				</BNavItemDropdown>
				&nbsp; &nbsp;

				<!-- Competition -->
				<BNavItemDropdown text="Competition">
					<BDropdownItem to="/schedule">Schedule and Results</BDropdownItem>
					<BDropdownItem to="/stats/player_stats"
						>Player Stats Fifteens</BDropdownItem
					>
					<BDropdownItem to="/stats/player_stats7s"
						>Player Stats Sevens</BDropdownItem
					>
					<BDropdownItem to="/stats/team_stats">Team Record</BDropdownItem>
					<BDropdownItem to="/stats/player_history"
						>Player History</BDropdownItem
					>
				</BNavItemDropdown>

				<!-- History -->
				<BNavItemDropdown text="History">
					<BDropdownItem v-if="rosters" to="/oldrosters"
						>Game Rosters 1987-2004</BDropdownItem
					>
					<BDropdownItem to="/content/34">Photos</BDropdownItem>
					<BDropdownItem v-if="videos" to="/video">Videos</BDropdownItem>
					<BDropdownItem to="/archive/documents"
						>Document Archives</BDropdownItem
					>

					<BDropdownItem to="/archive/newsletters"
						>Newsletter Archives</BDropdownItem
					>
					<BDropdownItem to="/archive/news">News Archives</BDropdownItem>
				</BNavItemDropdown>
				<a
					v-if="register"
					class="btn btn-outline-light btn-sm"
					href="/register/men"
					>Register</a
				>
			</BNavbarNav>
		</BCollapse>
	</BNavbar>
</template>

<script setup>
import { contentService } from "~/services";

defineProps({
	rosters: { type: Boolean, default: false },
	videos: { type: Boolean, default: false },
	register: { type: Boolean, default: false },
});

// custom content pages listed under "About"
const content = ref([]);
contentService.getCustomMenuItems().then((data) => {
	content.value = data;
});
</script>
