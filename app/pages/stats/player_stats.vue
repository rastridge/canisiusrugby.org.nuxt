<template>
	<div>
		<CommonHeader title="Player Stats - Fifteens" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<div class="row">
				<div class="col-sm-12">
					<!-- User Interface controls -->
					<BRow>
						<BCol lg="6" class="my-1">
							<BFormGroup
								label="Filter On"
								label-cols-sm="3"
								label-align-sm="end"
								label-size="sm"
								description="Leave all unchecked to filter on all data"
								class="mb-0"
							>
								<BFormCheckboxGroup v-model="filterOn" class="mt-1">
									<BFormCheckbox value="name">Name</BFormCheckbox>
									<BFormCheckbox value="year">Joined</BFormCheckbox>
									<BFormCheckbox value="isactive">Status</BFormCheckbox>
								</BFormCheckboxGroup>
							</BFormGroup>
						</BCol>

						<BCol lg="6" class="my-1">
							<BFormGroup
								label="Filter"
								label-cols-sm="3"
								label-align-sm="end"
								label-size="sm"
								label-for="filterInput"
								class="mb-0"
							>
								<BInputGroup size="sm">
									<BFormInput id="filterInput" v-model="filter" type="search" placeholder="Type to Search" />
									<BButton :disabled="!filter" @click="filter = ''">Clear</BButton>
								</BInputGroup>
							</BFormGroup>
						</BCol>

						<BCol sm="5" md="6" class="my-1">
							<BFormGroup
								label="Per page"
								label-cols-sm="6"
								label-cols-md="4"
								label-cols-lg="3"
								label-align-sm="end"
								label-size="sm"
								label-for="perPageSelect"
								class="mb-0"
							>
								<BFormSelect id="perPageSelect" v-model="perPage" size="sm" :options="pageOptions" />
							</BFormGroup>
						</BCol>

						<BCol sm="7" md="6" class="my-1">
							<BPagination
								v-model="currentPage"
								:total-rows="totalRows"
								:per-page="perPage"
								align="fill"
								size="sm"
								class="my-0"
							/>
						</BCol>
					</BRow>
					<div class="news-frame">
						<!-- Main table element -->
						<BTable
							v-model:sort-by="sortBy"
							show-empty
							small
							responsive
							class="text-nowrap"
							:items="data"
							:fields="fields"
							:current-page="currentPage"
							:per-page="perPage"
							:filter="filter"
							:filterable="filterOn"
							:initial-sort-direction="sortDirection"
							@filtered="onFiltered"
						>
							<template #cell(actions)="row">
								<BButton size="sm" class="me-1" @click="info(row.item, row.index, $event.target)">
									Info modal
								</BButton>
								<BButton size="sm" @click="row.toggleDetails">
									{{ row.detailsShowing ? 'Hide' : 'Show' }} Details
								</BButton>
							</template>

							<template #row-details="row">
								<BCard>
									<ul>
										<li v-for="(value, key) in row.item" :key="key">{{ key }}: {{ value }}</li>
									</ul>
								</BCard>
							</template>
						</BTable>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { statsService } from '~/services'

useHead({ title: '15s Player Statistics' })

const data = ref(null)
const fields = [
	{
		key: 'name',
		label: 'Player',
		sortable: true,
		initialSortDirection: 'desc',
	},
	{
		key: 'games',
		label: 'Games',
		sortable: true,
		class: 'text-center',
	},
	{
		key: 'isactive',
		label: 'Status',
		formatter: ({ value }) => {
			return value ? 'Active' : 'Alum'
		},
		sortable: true,
		sortByFormatted: true,
		filterByFormatted: true,
	},
	{
		key: 'year',
		label: 'Joined',
		sortable: true,
	},
	{
		key: 'tries',
		label: 'Tries',
		sortable: true,
	},
	{
		key: 'conv',
		label: 'Conv',
		sortable: true,
	},
	{
		key: 'pk',
		label: 'PK',
		sortable: true,
	},
	{
		key: 'dg',
		label: 'DG',
		sortable: true,
	},
	{
		key: 'yellow',
		label: 'YEL',
		sortable: true,
	},
	{
		key: 'red',
		label: 'RED',
		sortable: true,
	},
	{
		key: 'pts',
		label: 'PTS',
		sortable: true,
	},
	{
		key: 'tpg',
		label: 'TPG',
		sortable: true,
	},
]
const currentPage = ref(1)
const perPage = ref(10)
const pageOptions = [10, 15, 20]
const sortBy = ref([])
const sortDirection = 'asc'
const filter = ref('')
const filterOn = ref([])
const totalRows = ref(0)
const error = ref('')

function getPlayerStats(id) {
	statsService.getPlayerStats(id).then((stats) => {
		data.value = stats
		totalRows.value = stats.length
	})
}

function onFiltered(filteredItems) {
	// Trigger pagination to update the number of buttons/pages due to filtering
	totalRows.value = filteredItems.length
	currentPage.value = 1
}

getPlayerStats(1)
</script>

<style lang="scss" scoped>
.frame {
	padding: 1rem;
	margin-top: 1rem;
	background-color: rgb(255, 255, 255);
}
</style>
