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
							v-model="year"
							:options="years"
							value-field="yr"
							text-field="yr"
							disabled-field="notEnabled"
							@update:model-value="setDate"
						/>
					</div>
				</div>
			</form>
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
import moment from 'moment'
import { contributionService } from '~/services'

definePageMeta({ layout: 'admin' })

const app = 'contributions'
const { editable, addable, deleteable, statusable, viewable } = usePerms(app)
const contributionsStore = useContributionsStore()

const data = ref(null)
const error = ref('')
const year = ref(moment().format('YYYY'))
const years = ref([])

function createYears() {
	const list = []
	const thisyear = parseInt(moment().format('YYYY'))
	for (let y = 2012; y <= thisyear; y++) {
		list.push(y)
	}
	years.value = list
}

function setDate(value) {
	year.value = value
	contributionsStore.year = value
	getYearContributions(value)
}

function getYearContributions(yr) {
	contributionService.getYearContributions(yr).then(
		(d) => {
			data.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

getYearContributions(year.value)
if (contributionsStore.year) {
	year.value = contributionsStore.year
} else {
	// today year
	year.value = moment().format('YYYY')
	contributionsStore.year = year.value
}
createYears()

function addItem() {
	navigateTo(`/admin/${app}/add`)
}
function deleteItem(id) {
	contributionService.deleteOne(id).then()
}
function changeStatus({ id, status }) {
	const s = status ? '0' : '1'
	contributionService.changeStatus(id, s).then()
}
</script>
