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
							disabled-field="notEnabled"
							@update:model-value="setYear"
						/>
					</div>
				</div>
			</form>

			<RenderList
				:data="filteredData"
				:app="app"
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
import { newsletterService } from '~/services'

definePageMeta({ layout: 'admin' })

const app = 'newsletters'
const { editable, addable, deleteable, viewable } = usePerms(app)
const newslettersStore = useNewslettersStore()

const data = ref(null)
const error = ref('')
const thisyear = parseInt(moment().format('YYYY'))
const year = ref(newslettersStore.year || thisyear)
const years = []
for (let y = 2004; y <= thisyear; y++) years.push(y)

const filteredData = computed(() =>
	// eslint-disable-next-line eqeqeq
	data.value.filter((d) => moment(d.dt).format('YYYY') == year.value)
)

function setYear(value) {
	year.value = value
	newslettersStore.year = value
}

newsletterService.getAll().then(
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
	newsletterService.deleteOne(id)
}
function changeStatus({ id, status }) {
	newsletterService.changeStatus(id, status ? '0' : '1')
}
</script>
