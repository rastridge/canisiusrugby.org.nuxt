<template>
	<div>
		<AdminHeader :title="app" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<!-- Member type input-->
			<form>
				<div class="mb-3 row justify-content-center">
					<div class="col-sm-4">
						<BFormSelect
							v-model="member_type_id"
							:options="memberTypes"
							value-field="member_type_id"
							text-field="member_type"
							@update:model-value="setMember_type_id"
						/>
					</div>
				</div>

				<div class="mb-3 row justify-content-center">
					<div class="col-sm-4">
						<BFormSelect v-model="alpha" :options="alphas" @update:model-value="setAlpha" />
					</div>
				</div>
			</form>

			<div class="row justify-content-center">
				<div class="col-sm-8">
					<LookupByEmail />
				</div>
			</div>

			<RenderList
				:data="filteredData"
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
import { accountService } from '~/services'

definePageMeta({ layout: 'admin' })

const app = 'accounts/men'
const { editable, addable, deleteable, statusable, viewable } = usePerms(app)
const accountsStore = useAccountsStore()

const data = ref(null)
const error = ref('')
const memberTypes = ref([])
const member_type_id = ref(accountsStore.type || '9')
const alpha = ref(accountsStore.alpha || 'a')
const alphas = [{ text: 'All', value: 'a' }, ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')]

const filteredData = computed(() => {
	// eslint-disable-next-line eqeqeq
	const temp = data.value.filter((d) => d.member_type_id == member_type_id.value)
	if (alpha.value !== 'a') {
		// eslint-disable-next-line eqeqeq
		return temp.filter((d) => d.member_lastname[0] == alpha.value)
	}
	return temp
})

function getAll() {
	accountService.getAll().then(
		(d) => {
			data.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

getAll()
accountService.getMemberTypes().then((membertypes) => {
	memberTypes.value = membertypes
})

function setMember_type_id(value) {
	member_type_id.value = value
	accountsStore.type = value
}
function setAlpha(value) {
	alpha.value = value
	accountsStore.alpha = value
}
function addItem() {
	navigateTo(`/admin/${app}/add`)
}
function deleteItem(id) {
	accountService.deleteOne(id)
}
function changeStatus({ id, status }) {
	accountService.changeStatus(id, status ? '0' : '1')
}
</script>
