<!-- eslint-disable vue/no-v-html -->
<template>
	<div class="News">
		<CommonHeader title="News" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<!-- games -->
			<div class="row">
				<div class="col-sm-12 col-md-6">
					<LazyAdjacentGames direction="last" />
				</div>
				<div class="col-sm-12 col-md-6">
					<LazyAdjacentGames direction="next" />
				</div>
			</div>
			<!-- twitter -->
			<!--
			<div class="row">
				<div class="col-sm-12 col-md-6">
					<div class="news-frame subheader text-center">
						<a href="#twitter">Latest on Twitter</a>
					</div>
				</div>
				<div class="col-sm-12 col-md-6">
					<div class="news-frame subheader text-center">
						<a href="#facebook">Latest on Facebook</a>
					</div>
				</div>
			</div>
			-->

			<!-- News items -->
			<div class="row">
				<div v-for="newsitem in data" :key="newsitem.news_id" class="col-sm-6">
					<BCard style="width: 100%; min-height: 300px" class="mb-2 news-frame">
						<template #header>
							<div class="mb-0 datefont">
								Posted {{ $moment(newsitem.dt).format('dddd, MMMM Do YYYY') }}
								<span style="font-size: 7px">{{ newsitem.news_id }}</span>
							</div>
						</template>
						<BCardText>
							<h4 class="text-center">{{ newsitem.news_title }}</h4>
						</BCardText>
						<BCardText>
							<p class="text-center">{{ newsitem.news_synop }}</p>
						</BCardText>
						<template #footer>
							<div class="text-center">
								<BButton size="sm" variant="light" class="btn-link" @click="selectItem(newsitem); showModal = true">
									Read More
								</BButton>
							</div>
						</template>
					</BCard>
				</div>
			</div>

			<a id="facebook" />
			<a id="twitter" />
			<!-- FB
				<div class="row">
				<div class="col-sm-12 col-md-6">
					<div class="b-card news-frame text-center">
						<iframe
							src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FBuffaloRugbyClub%2F&tabs=timeline&width=340&height=400&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false&appId"
							width="340"
							height="400"
							style="border: none; overflow: hidden"
							scrolling="no"
							frameborder="0"
							allowTransparency="true"
							allow="encrypted-media"
						></iframe>
					</div>
				</div>
						  -->

			<!-- Twiiter plugin -->
			<!--
					<div class="col-sm-12 col-md-6">
					<div class="b-card news-frame text-center">
						<a
							class="twitter-timeline"
							data-width="340"
							data-height="400"
							href="https://twitter.com/BuffaloRFC?ref_src=twsrc%5Etfw"
							>Tweets by BuffaloRFC</a
						>
					</div>
				</div>
				-->

			<!-- Recent Updates- -->
			<div class="row">
				<div class="col-sm-12 col-md-6">
					<div class="b-card news-frame">
						<LazyRecentUpdates />
					</div>
				</div>
			</div>
		</div>

		<!-- Modal - -->
		<BModal v-model="showModal" size="xl">
			<template #header>
				<h5>
					Posted
					{{ $moment(selecteditem.dt).format('dddd, MMMM Do YYYY') }}
				</h5>
				<div class="w-50">
					<BButton variant="primary" size="sm" class="float-end" @click="showModal = false">
						Return to News
					</BButton>
				</div>
			</template>

			<template #default>
				<div class="d-block text-center">
					<h3>{{ selecteditem.news_title }}</h3>
				</div>
				<div class="d-block text-start">
					<p v-html="selecteditem.news_article"></p>
				</div>
			</template>

			<template #footer>
				<div class="w-100">
					<BButton variant="primary" size="sm" class="float-start" @click="showModal = false">
						Return to News
					</BButton>
				</div>
			</template>
		</BModal>
	</div>
</template>

<script setup>
import { newsService } from '~/services'

useHead({
	title: 'News',
	script: [
		{
			src: 'https://platform.twitter.com/widgets.js',
		},
	],
})

const selecteditem = ref('')
const data = ref(null)
const error = ref('')
const showModal = ref(false)

function getAllCurrent() {
	newsService.getAllCurrent().then(
		(d) => {
			data.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

function selectItem(item) {
	selecteditem.value = item
}

getAllCurrent()
</script>
