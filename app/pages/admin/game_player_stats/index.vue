<template>
	<div>
		<AdminHeader :title="app" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<div class="row">
				<div class="col-sm-12">
					<div class="text-center">
						<form>
							<div class="mb-3 row justify-content-center">
								<div class="col-sm-4">
									<BFormSelect
										v-model="season"
										:options="seasons"
										value-field="season"
										text-field="text"
										@update:model-value="setDate"
									/>
								</div>
							</div>
						</form>
					</div>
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
import moment from 'moment'
import { statsService } from '~/services'

definePageMeta({ layout: 'admin' })

const app = 'game_player_stats'
const { editable, addable, deleteable, statusable, viewable } = usePerms(app)
const statsStore = useStatsStore()

const data = ref(null)
const error = ref('')
const season = ref({})
const seasons = ref([])

const filteredData = computed(() => {
	const seasonYear = season.value.year
	const filtered = data.value.filter((d) => {
		const year1 = moment(d.date).format('YYYY')
		const year2 = moment(d.date).add(-1, 'year').format('YYYY')
		const consecutive = seasonYear === year1 || seasonYear === year2
		return consecutive
	})
	const filtered2 = filtered.filter((d) => {
		let year1 = moment(seasonYear).format('YYYY')
		let year2 = moment(seasonYear).add(1, 'year').format('YYYY')
		year1 = year1 + '-08-01'
		year2 = year2 + '-07-31'
		const between = moment(d.date).isBetween(year1, year2, 'day', '[]')
		return between
	})
	return filtered2.reverse()
})

function setDate(value) {
	season.value = value
	statsStore.season = value
	getYear(season.value.year)
}

function getYear(year) {
	statsService.getYear(year).then(
		(d) => {
			data.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

function currentSeason() {
	if (statsStore.season) {
		season.value = statsStore.season
	} else {
		const year1 = moment()
		const year2 = moment(year1).add(1, 'year')

		season.value.year = year1.format('YYYY')
		season.value.season = year1.format('YYYY') + '-' + year2.format('YYYY')
	}
}

function makeSeasons() {
	const list = []
	const thisyear = parseInt(moment().format('YYYY'))
	for (let y = thisyear; y >= 1966; y--) {
		const year1 = moment(y.toString())
		const year2 = moment(year1).add(1, 'year')
		const label = year1.format('YYYY') + '-' + year2.format('YYYY')
		list.push({
			season: {
				year: year1.format('YYYY'),
				season: label,
			},
			// BFormSelect (bootstrap-vue-next) can't read a nested text-field path
			text: label,
		})
	}
	seasons.value = list
}

currentSeason()
getYear(season.value.year)
makeSeasons()

function addItem() {
	navigateTo(`/admin/${app}/add`)
}
function deleteItem(id) {
	statsService.deleteOne(id).then(getYear(season.value.year))
}
function changeStatus({ id, status }) {
	statsService.changeStatus(id, status ? '0' : '1')
}
</script>
