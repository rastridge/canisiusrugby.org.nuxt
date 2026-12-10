<!-- Top social bar + logo shared by the default and landing layouts. -->
<template>
	<div>
		<nav class="navbar justify-content-center bg-dark">
			<a
				class="btn btn-outline-light btn-sm"
				href="mailto:admin@canisisrugby.org"
				>Info</a
			>
			<a
				class="btn btn-link"
				href="https://www.facebook.com/groups/57426718803/"
				target="_blank"
			>
				<template v-if="labels">Active </template>
				<img
					src="https://api.canisiusrugby.org/imgs/social_icons/Facebook.png"
					width="100"
					height="25"
					alt="facebook"
				/>
			</a>
			<a
				class="btn btn-link"
				href="https://www.facebook.com/groups/1220166308039205/"
				target="_blank"
			>
				<template v-if="labels">Alumni </template>
				<img
					src="https://api.canisiusrugby.org/imgs/social_icons/Facebook.png"
					width="100"
					height="25"
					alt="facebook"
				/>
			</a>
			<a
				class="btn btn-link"
				href="https://www.youtube.com/channel/UCqYvbpfEGggXQ_x5FBKPTHg"
				target="_blank"
			>
				<img
					src="https://api.canisiusrugby.org/imgs/social_icons/YouTube.png"
					width="100"
					height="25"
					alt="youtube"
				/>
			</a>
			<a class="btn btn-outline-light btn-sm" href="/register/men"
				>Men Register</a
			>
		</nav>

		<div class="row">
			<div class="col-sm-12">
				<div class="text-center">
					<div class="brand">CANISIUS</div>
					<img
						src="https://api.canisiusrugby.org/imgs/crabbies.png"
						alt="Canisius Rugby"
						class="bflo-logo"
					/>
					<div class="brand">RUGBY</div>
				</div>
			</div>
		</div>

		<div class="row">
			<div class="col-sm-12">
				<div class="text-center">
					<div class="address-bar">Home Field Delaware Park</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
defineProps({
	// landing layout shows "Active" / "Alumni" next to the facebook links
	labels: { type: Boolean, default: false },
});
</script>
