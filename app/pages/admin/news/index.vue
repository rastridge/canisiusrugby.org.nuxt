<template>
	<div>
		<AdminHeader :title="app" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<form>
				<div class="row mb-3 justify-content-center">
					<div class="col-sm-4">
						<BFormSelect v-model="year" :options="years" @update:model-value="setYear" />
					</div>
				</div>
			</form>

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
import { newsService } from '~/services'

definePageMeta({ layout: 'admin' })

const app = 'news'
const { editable, addable, deleteable, statusable, viewable } = usePerms(app)
const newsStore = useNewsStore()

const data = ref(null)
const error = ref('')
const thisyear = parseInt(moment().format('YYYY'))
const year = ref(newsStore.year || thisyear)
const years = []
for (let y = 2004; y <= thisyear; y++) years.push(y)

const filteredData = computed(() =>
	data.value.filter((d) => moment(d.dt).format('YYYY') == year.value)
)

function setYear(value) {
	year.value = value
	newsStore.year = value
}

newsService.getAll().then(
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
	newsService.deleteOne(id)
}
function changeStatus({ id, status }) {
	newsService.changeStatus(id, status ? '0' : '1')
}
</script>
