<template>
	<div>
		<AdminHeader :title="app" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<div class="info-frame">
				<p>1. Change status of old votes to inactive</p>
				<p>2. Create new voting questions</p>
				<p>
					3. Send newsletter to voters containing this link:
					"/admin/votes/start"
				</p>
			</div>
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
import { votesService } from '~/services'

definePageMeta({ layout: 'admin' })

const app = 'votes'
const { editable, addable, deleteable, statusable, viewable } = usePerms(app)

const data = ref(null)
const error = ref('')

votesService.getAll().then(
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
	votesService.deleteOne(id)
}
function changeStatus({ id, status }) {
	votesService.changeStatus(id, status ? '0' : '1')
}
</script>
