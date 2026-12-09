<!-- eslint-disable vue/no-v-html -->
<template>
	<div id="page">
		<h1 class="subheader">{{ title }}</h1>
		<p><span v-html="article"></span></p>
	</div>
</template>

<script setup>
import { newsService } from '~/services'

const route = useRoute()
const id = route.params.id
const title = ref('')
const synop = ref('')
const article = ref('')
const event_dt = ref('')

function setNewsInfo(u) {
	title.value = u.news_title
	synop.value = u.news_synop
	article.value = u.news_article
	event_dt.value = u.news_event_dt
}

newsService
	.getOne(id) // not using the store !
	.then((news) => {
		setNewsInfo(news)
	})
</script>
