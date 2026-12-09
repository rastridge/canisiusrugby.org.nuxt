<template>
	<div>
		<AdminHeader :title="app" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<RenderList
				:data="data"
				:app="app"
				:statusable="statusable"
				:editable="editable"
				:deleteable="deleteable"
				:addable="addable"
				:viewable="viewable"
				@change-status="changeStatus"
				@delete-item="deleteItem"
				@add-item="addItem"
			/>
		</div>
	</div>
</template>

<script setup>
import { contentService } from '~/services'

definePageMeta({ layout: 'admin' })

const app = 'content'
const { editable, addable, deleteable, statusable, viewable } = usePerms(app)

const data = ref(null)
const error = ref('')

contentService.getAll().then(
	(d) => {
		data.value = d
	},
	(err) => {
		error.value = err
	}
)

function addItem() {
	navigateTo(`/admin/${app}/add`)
}
function deleteItem(id) {
	contentService.deleteOne(id)
}
function changeStatus({ id, status }) {
	contentService.changeStatus(id, status ? '0' : '1')
}
</script>
