<template>
	<div>
		<AdminHeader :title="app" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<BButton size="md" variant="primary" class="mb-4" @click="viewList"> View Supporting Accounts </BButton>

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
import { supportingaccountsService } from '~/services'

definePageMeta({ layout: 'admin' })

const app = 'supporting_accounts'
const { editable, addable, deleteable, statusable, viewable } = usePerms(app)

const data = ref(null)
const error = ref('')

supportingaccountsService.getAll().then(
	(d) => {
		data.value = d
	},
	(err) => {
		error.value = err
	}
)

function viewList() {
	navigateTo('/admin/supporting_accounts/list')
}
function addItem() {
	navigateTo(`/admin/${app}/add`)
}
function deleteItem(id) {
	supportingaccountsService.deleteOne(id).then()
}
function changeStatus({ id, status }) {
	const s = status ? '0' : '1'
	supportingaccountsService.changeStatus(id, s).then()
}
</script>
