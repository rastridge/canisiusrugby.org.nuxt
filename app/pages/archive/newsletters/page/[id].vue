<!-- eslint-disable vue/no-v-html -->
<template>
	<div id="page">
		<h1 class="subheader">{{ subject }}</h1>
		<p><span v-html="body_html"></span></p>
	</div>
</template>

<script setup>
import { newsletterService } from '~/services'

useHead({ title: 'Newsletters' })

const route = useRoute()
const id = route.params.id
const subject = ref('')
const body_html = ref('')

function setNewsletterInfo(u) {
	subject.value = u.newsletter_subject
	body_html.value = u.newsletter_body_html
}

newsletterService
	.getOne(id) // not using the store !
	.then((newsletter) => {
		setNewsletterInfo(newsletter)
	})
</script>
