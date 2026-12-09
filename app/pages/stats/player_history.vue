<template>
	<div id="player-history">
		<CommonHeader title="Player History" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!suggestions" />
		<div v-else>
			<div class="row justify-content-md-center">
				<div class="col-md-auto">
					<div class="mb-3">
						<label class="col-form-label">Enter Member, Last Name first</label>
						<AutoComplete :items="suggestions" @set-id="setAccountId($event)" />
						<span v-if="v$.account_id.required.$invalid" class="error">Member is required</span>
					</div>
				</div>
				<div class="col col-lg-2"></div>
			</div>

			<div class="row justify-content-md-center">
				<div class="col-md-auto">
					<div class="info-frame">
						<p>Sort by tries, conversion, penalty kicks, date, opponent</p>
						<p>Search by venue, date, opponent and then sort by tries, conv, etc.</p>
						<p>
							For example search by "aard" and sort by "tries" to discover in which Aardvark match you
							scored the most tries.
						</p>
						<p>OR no search, just sort by pen kick to find the match you made the most penalty kicks.</p>
						<p>
							OR search for Wolfhounds to see how matches you played in against Cincinnati or Boston
							Irish
						</p>
						<p>OR search by year. For example "2004"</p>
					</div>
				</div>
			</div>

			<div v-if="data">
				<div class="row justify-content-md-center">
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
										<BFormCheckbox value="opponent">Opponent</BFormCheckbox>
										<BFormCheckbox value="venue">Venue</BFormCheckbox>
										<BFormCheckbox value="date">Date</BFormCheckbox>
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
					</div>
				</div>
				<br />
				<br />
				<div class="row justify-content-md-center">
					<div class="col-sm-12">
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
								<template #cell(opponent)="row">
									<a href="#" @click.prevent="selectItem(row.item)">
										{{ row.item.opponent }}
									</a>
								</template>
							</BTable>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- The modal -->
		<BModal v-model="showModal" size="xl" button-size="sm">
			<template #header>
				<h5>{{ selecteditem.opponent }}</h5>
				<div class="w-100">
					<BButton variant="primary" size="sm" class="float-end" @click="showModal = false">Close</BButton>
				</div>
			</template>
			<div style="background-color: #fff">
				<table class="table table-sm text-nowrap">
					<tbody>
						<tr>
							<td>
								<strong>
									{{ $moment(selecteditem.date).format('ddd, MMM D YYYY') }}
									{{ selecteditem.KO_time }}
								</strong>
							</td>
						</tr>
						<tr>
							<td>
								Game level -
								{{ getGameLevelCode(selecteditem) }}
							</td>
						</tr>
						<tr>
							<td>
								{{ getResultCode(selecteditem) }}
								{{ selecteditem.ptsFor }} -
								{{ selecteditem.ptsAgn }}
							</td>
						</tr>
						<tr>
							<td>Venue - {{ selecteditem.venue }}</td>
						</tr>
						<tr>
							<td>Game type - {{ selecteditem.game_type }}</td>
						</tr>
					</tbody>
				</table>
			</div>
			<div v-if="players" class="table-responsive">
				<table class="table table-sm table-bordered text-nowrap">
					<thead>
						<tr>
							<th width="10" align="left">Pos</th>
							<th width="100" nowrap="nowrap" align="left">Player</th>
							<th width="10">Tries</th>
							<th width="10">Assts</th>
							<th width="10">Conv</th>
							<th width="10">PenK</th>
							<th width="10">DropG</th>
							<th width="10">Yel</th>
							<th width="10">Red</th>
							<th width="100" nowrap>Replaced by</th>
						</tr>
					</thead>
					<tbody>
						<tr v-for="player in players" :key="player.position_id">
							<td align="left">{{ player.position_id }}</td>
							<td>{{ player.pfn }} {{ player.pln }}</td>
							<td>{{ player.tries ? player.tries : '' }}</td>
							<td>
								{{ player.assists ? player.assists : '' }}
							</td>
							<td>{{ player.conv ? player.conv : '' }}</td>
							<td>{{ player.penk ? player.penk : '' }}</td>
							<td>{{ player.penk ? player.penk : '' }}</td>
							<td>{{ player.yellow ? player.yellow : '' }}</td>
							<td>{{ player.red ? player.red : '' }}</td>
							<td>{{ player.rfn }} {{ player.rln }}</td>
						</tr>
					</tbody>
				</table>
			</div>
			<template #footer>
				<div class="w-100">
					<BButton variant="primary" size="sm" class="float-end" @click="showModal = false">Close</BButton>
				</div>
			</template>
		</BModal>
	</div>
</template>

<script setup>
import { useVuelidate } from '@vuelidate/core'
import { required } from '@vuelidate/validators'
import moment from 'moment'
import { statsService, accountService } from '~/services'

useHead({ title: 'Player History' })

const form = reactive({
	account_id: '',
})
const rules = {
	account_id: { required },
}
const v$ = useVuelidate(rules, form)

const suggestions = ref(null)
const data = ref(null)
const players = ref(null)
const selecteditem = ref('')
const showModal = ref(false)

function formatDate(value) {
	return moment(value).format('MMM DD  YYYY')
}

const fields = [
	{
		key: 'date',
		label: 'Date',
		sortable: true,
		formatter: ({ value }) => formatDate(value),
	},
	{
		key: 'opponent',
		label: 'Opponent',
		sortable: true,
	},
	{
		key: 'venue',
		label: 'Venue',
		sortable: true,
	},
	{
		key: 'ptsFor',
		label: 'ptsFor',
		sortable: true,
	},
	{
		key: 'ptsAgn',
		label: 'ptsAgn',
		sortable: true,
	},
	{
		key: 'tries',
		label: 'Tries',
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

function getGameLevelCode(stat) {
	const Year = parseInt(moment(stat.date).format('YYYY'))
	let level = ''

	if (Year === 2007 || Year === 2008 || Year === 2009 || Year === 2011) {
		if (stat.game_level === 'A') {
			level = 'D1'
		} else if (stat.game_level === 'B') {
			level = 'D3'
		} else {
			level = stat.game_level
		}
	} else if (Year === 2010 || Year === 2013 || Year === 2014 || Year === 2015) {
		if (stat.game_level === 'A') {
			level = 'D2'
		} else if (stat.game_level === 'B') {
			level = 'D3'
		} else {
			level = stat.game_level
		}
	} else if (Year === 2012) {
		if (stat.game_level === 'A') {
			level = 'D1'
		} else if (stat.game_level === 'B') {
			level = 'D2'
		} else {
			level = stat.game_level
		}
	} else if (stat.game_level === 'A') {
		level = 'A'
	} else if (stat.game_level === 'B') {
		level = 'B'
	} else if (stat.game_level === 'C') {
		level = 'C'
	} else {
		level = stat.game_level
	}
	return level
}

function getResultCode(stat) {
	let code = ''
	if (stat.ptsFor !== 0 || stat.ptsAgn !== 0) {
		if (stat.ptsFor > stat.ptsAgn) {
			code = 'W'
		} else if (stat.ptsFor < stat.ptsAgn) {
			code = 'L'
		} else {
			code = 'T' // else both 0 show nothin
		}
	}
	return code
}

function getPlayers(game_id) {
	statsService.getPlayers(game_id).then((p) => {
		players.value = p
	})
}

function selectItem(item) {
	selecteditem.value = item
	getPlayers(item.game_id)
	showModal.value = true
}

accountService.getAll().then(
	(accounts) => {
		suggestions.value = accounts
	},
	(err) => {
		error.value = err
	}
)

function setAccountId(value) {
	form.account_id = value
	v$.value.account_id.$touch()
	playerGamesPlayed(form.account_id)
}

function playerGamesPlayed(id) {
	statsService.playerGamesPlayed(id).then((stats) => {
		data.value = stats
		totalRows.value = stats.length
	})
}

function onFiltered(filteredItems) {
	// Trigger pagination to update the number of buttons/pages due to filtering
	totalRows.value = filteredItems.length
	currentPage.value = 1
}
</script>
