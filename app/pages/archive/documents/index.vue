<template>
	<div>
		<CommonHeader title="Document Archive" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<div class="row justify-content-center">
				<div class="col-4">
					<div class="mb-3 text-center">
						<BFormSelect
							v-model="year"
							:options="years"
							class="mb-3"
							value-field="yr"
							text-field="yr"
							disabled-field="notEnabled"
						/>
					</div>
				</div>
			</div>

			<div class="row">
				<div class="col-12">
					<!-- Archive list -->
					<JwPagination
						style="margin: 1em"
						class="paging text-center"
						:items="filteredData"
						:page-size="20"
						@change-page="onChangePage"
					/>
				</div>
			</div>

			<div class="news-frame">
				<ul class="list-group">
					<li
						v-for="item in pageOfData"
						:key="item.id"
						class="list-group-item list-group-item-action"
						href="#"
						@click.prevent="selectItem(item); showModal = true"
					>
						<span class="subsubheader"> {{ item.archive_title }} - </span>
						<span class="subheader" style="color: #00f"> {{ item.archive_description }} &nbsp;&nbsp; </span>
						<span style="font-size: 8px; color: #bbbbbb">{{ item.id }}</span>
					</li>
				</ul>
			</div>
		</div>
		<!-- modal -->
		<BModal v-model="showModal" size="xl" centered no-footer>
			<template #header>
				<h5>{{ item.archive_title }}</h5>
				<div class="w-50">
					<BButton variant="primary" size="sm" class="float-end" @click="showModal = false">
						Return to Documents
					</BButton>
				</div>
			</template>
			<iframe
				v-if="item.archive_filepath"
				:src="item.archive_filepath"
				class="w-100"
				style="height: 80vh"
				title="document"
			></iframe>
		</BModal>
	</div>
</template>

<script setup>
import moment from 'moment'
import { archiveService } from '~/services'

useHead({ title: 'Documents Archive' })

const item = ref({})
const data = ref(null)
const pageOfData = ref([])
const startyear = 1987
const year = ref(parseInt(moment().format('YYYY')))
const years = ref([])
const error = ref('')
const showModal = ref(false)

const filteredData = computed(() => data.value.filter((d) => parseInt(d.archive_date) === year.value))

function createYears() {
	const list = []
	for (let y = startyear; y <= year.value; y++) {
		list.push(y)
	}
	years.value = list
}

function onChangePage(pageOfItems) {
	pageOfData.value = pageOfItems
}

function getAll() {
	archiveService.getAll().then(
		(d) => {
			data.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

function getOne(id) {
	archiveService.getOne(id).then(
		(d) => {
			item.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

function selectItem(selected) {
	getOne(selected.id)
}

getAll()
createYears()
</script>
