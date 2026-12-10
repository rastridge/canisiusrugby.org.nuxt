<template>
	<div id="page">
		<CommonHeader :title="item.content_name" />
		<br />
		<!-- eslint-disable-next-line vue/no-v-html -->
		<div v-html="item.content_body"></div>
	</div>
</template>

<script setup>
import { contentService } from "~/services";

const route = useRoute();

const id = route.params.id;
const item = ref({});
const error = ref("");

useHead({ title: () => item.content_name });

contentService.getOne(id).then(
	(data) => {
		item.value = data;
	},
	(err) => {
		error.value = err;
	},
);
</script>
<style></style>
