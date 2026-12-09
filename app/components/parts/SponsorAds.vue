<template>
	<div id="sponsorad">
		<div class="row">
			<div class="col-sm-12">
				<div v-if="item" class="m-3">
					<a :href="item.ad_client_website" target="_blank">
						<img :src="item.ad_image_path" class="img-fluid" alt="sponsor" />
					</a>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { sponsorService } from '~/services'

const sponsors = ref([])
const item = ref(null)
const route = useRoute()

// show a random current sponsor, changing on every navigation
function showRandomSponsor() {
	if (!sponsors.value.length) return
	item.value = sponsors.value[Math.floor(Math.random() * sponsors.value.length)]
}

sponsorService.getAllCurrent().then((data) => {
	sponsors.value = data
	showRandomSponsor()
})

watch(() => route.fullPath, showRandomSponsor)
</script>
