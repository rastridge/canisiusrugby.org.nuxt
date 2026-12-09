<template>
	<div>
		<AdminHeader :title="app" />

		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>

		<div class="mb-3">
			<label class="col-sm-4 col-form-label" for="year"></label>
			<div class="col-sm-4">
				<BFormSelect
					v-model="year"
					:options="years"
					disabled-field="notEnabled"
					@update:model-value="setYear"
				/>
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
import moment from 'moment'
import { archiveService } from '~/services'

definePageMeta({ layout: 'admin' })

const app = 'archive'
const { editable, addable, deleteable, statusable, viewable } = usePerms(app)
const archiveStore = useArchiveStore()

const data = ref([])
const error = ref('')
const year = ref(archiveStore.year || 1987)
const years = []
const thisyear = parseInt(moment().format('YYYY'))
for (let y = 1987; y <= thisyear; y++) years.push(y)

const filteredData = computed(() => {
	if (data.value.length > 0) {
		// eslint-disable-next-line eqeqeq
		return data.value.filter((d) => d.archive_date == year.value)
	} else return []
})

function setYear(value) {
	year.value = value
	archiveStore.year = value
}

archiveService.getAll().then(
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
	archiveService.deleteOne(id)
}
function changeStatus({ id, status }) {
	archiveService.changeStatus(id, status ? '0' : '1')
}
</script>
