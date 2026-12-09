<template>
	<div id="page">
		<CommonHeader title="archive_title" />

		<iframe
			v-if="item.archive_filepath"
			:src="item.archive_filepath"
			class="w-100"
			style="height: 80vh"
			title="document"
		></iframe>
	</div>
</template>

<script setup>
import { archiveService } from '~/services'

useHead({ title: 'Archived Document' })

const route = useRoute()
const id = route.params.id
const item = ref({})
const error = ref('')

function getOne(itemId) {
	archiveService.getOne(itemId).then(
		(d) => {
			item.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

getOne(id)
</script>
