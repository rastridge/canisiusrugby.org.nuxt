<template>
	<div id="default">
		<div class="container-fluid">
			<SiteHeader />
			<MainMenu rosters register />

			<!--| CONTENT  |-->
			<div class="row">
				<div class="col-sm-12">
					<div class="box">
						<div id="content">
							<slot />
						</div>
					</div>
				</div>
			</div>

			<footer>
				<div class="row">
					<div class="col-sm-12 text-center">
						<p>Copyright {{ $moment().format('YYYY') }} &copy; The Canisius Rugby Club - Buffalo New York</p>
					</div>
				</div>
			</footer>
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
