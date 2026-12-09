<template>
	<div class="add">
		<AdminHeader title="Game Edit" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">Please fill the form correctly.</p>

		<form class="form">
			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- opponent input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="opponent">Opponent: </label>
				<div class="col-sm-5">
					<BFormInput
						id="opponent"
						v-model.trim="form.opponent"
						type="text"
						class="form-control"
						autofocus
						@update:model-value="v$.opponent.$touch()"
					/>
					<span v-if="v$.opponent.required.$invalid" class="error">Opponent is required</span>
				</div>
			</div>

			<!-- referee input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="referee">Referee name: </label>
				<div class="col-sm-5">
					<input id="referee" v-model.trim="form.referee" type="text" class="form-control" />
				</div>
			</div>

			<!-- venue input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="venue">Venue: </label>
				<div class="col-sm-6">
					<input
						id="venue"
						v-model.trim="form.venue"
						type="text"
						class="form-control"
						@input="v$.venue.$touch()"
					/>
					<span v-if="v$.venue.required.$invalid" class="error">Venue is required</span>
				</div>
			</div>

			<!-- comment input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="comment">Comment: </label>
				<div class="col-sm-4">
					<input id="comment" v-model.trim="form.comment" type="text" class="form-control" />
				</div>
			</div>

			<!-- date input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="date">Date: </label>
				<div class="col-sm-4">
					<DateInput id="date" v-model="form.date" @update:model-value="v$.date.$touch()" />
					<span v-if="v$.date.required.$invalid" class="error">Date is required</span>
				</div>
			</div>

			<!-- KO Time input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="KO_time"> KO Time:</label>
				<div class="col-sm-4">
					<TimeInput id="KO_time" v-model="form.KO_time" @update:model-value="v$.KO_time.$touch()" />
					<span v-if="v$.KO_time.required.$invalid" class="error">KO Time is required</span>
				</div>
			</div>

			<!-- Game type input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="game_type_id"> Game type:</label>
				<div class="col-sm-4">
					<select v-model="form.game_type_id" class="form-select" @change="v$.game_type_id.$touch()">
						<option disabled value="">Select game type</option>
						<option v-for="option in gameTypes" :key="option.game_type_id" :value="option.game_type_id">
							{{ option.game_type }}
						</option>
					</select>
					<br />
					<span v-if="v$.game_type_id.required.$invalid" class="error">Game Type is required</span>
				</div>
			</div>

			<!-- game level  -->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="game_level"> Game level:</label>
				<div class="col-sm-4">
					<select v-model="form.game_level" class="form-select" @change="v$.game_level.$touch()">
						<option disabled value="">Select game level</option>
						<option value="A">A</option>
						<option value="B">B</option>
						<option value="C">C</option>
						<option value="D">D</option>
					</select>
					<span v-if="v$.game_level.required.$invalid" class="error">Game level is required</span>
				</div>
			</div>

			<!-- points for -->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="ptsFor"> Points for:</label>
				<div class="col-sm-2">
					<input id="ptsFor" v-model="form.ptsFor" type="text" class="form-control" />
				</div>
			</div>

			<!-- points against -->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="ptsAgn"> Points against:</label>
				<div class="col-sm-2">
					<input id="ptsAgn" v-model="form.ptsAgn" type="text" class="form-control" />
				</div>
			</div>

			<!-- image -->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="image"> Select less than or equal to 800px 630px Image File::</label>
				<div class="col-sm-6">
					<input id="image" name="image" type="file" class="form-control" />
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="game_image"> Current game_image file name:</label>
				<div class="col-sm-6">
					<input id="game_image" name="game_image" type="text" class="form-control" />
				</div>
			</div>

			<!-- Select previous game for autofill -->
			<div class="mb-3">
				<label class="col-sm-6 col-form-label" for="reset"
					><div class="info-frame">
						If you want to select roster from a previous game? All current game info will be replaced.<span v-if="!form.date">You must first set a date for this game</span
						>
					</div>
				</label>
				<div v-if="form.date" class="col-sm-2">
					Check here
					<input v-if="form.date" id="reset" v-model="reset" type="checkbox" @input="resetPlayers()" />
				</div>
			</div>
			<br />
			<div v-if="reset && form.date">
				<div class="mb-3">
					<label class="col-sm-4 col-form-label" for="previous_game"> Select roster - Uncheck to cancel </label>
					<div class="col-sm-6">
						<select v-model="previous_game_id" class="form-select" @change="setPreviousGameId($event.target.value)">
							<option disabled value="">None</option>
							<option v-for="option in previousgames" :key="option.game_id" :value="option.game_id">
								{{ option.dt }} {{ option.opponent }} {{ option.game_level }}
							</option>
						</select>
						<div class="help-block info-frame">Selecting another roster will replace existing players on this roster!</div>
					</div>
				</div>
			</div>
			<!-- ------------ players --------------------------->
			<div class="table-responsive">
				<table id="roster-table" class="table table-borderless table-sm text-nowrap">
					<thead>
						<tr>
							<th>Pos</th>
							<th>Player</th>
							<th>Tries</th>
							<th>Assts</th>
							<th>Conv</th>
							<th>PenK</th>
							<th>DrpG</th>
							<th>Yel</th>
							<th>Red</th>
							<th>Replaced by</th>
						</tr>
					</thead>
					<tbody id="roster-tbody">
						<tr v-for="(item, index) in players" :key="item.position_id">
							<td>
								{{ index + 1 }}
							</td>
							<td>
								<AutoComplete
									:init="item.pln + ', ' + item.pfn"
									:items="suggestions"
									@set-id="setPlayerId($event, index)"
								/>
							</td>
							<td>
								<input v-model="players[index].tries" size="2px" type="text" />
							</td>
							<td>
								<input v-model="players[index].assists" size="2px" type="text" />
							</td>
							<td>
								<input v-model="players[index].conv" size="2px" type="text" />
							</td>
							<td>
								<input v-model="players[index].penk" size="2px" type="text" />
							</td>
							<td>
								<input v-model="players[index].dgoal" size="2px" type="text" />
							</td>
							<td>
								<input v-model="players[index].yellow" size="2px" type="text" />
							</td>
							<td>
								<input v-model="players[index].red" size="2px" type="text" />
							</td>
							<td>
								<AutoComplete
									:init="item.rln + ', ' + item.rfn"
									:items="suggestions"
									@set-id="setReplacedById($event, index)"
								/>
							</td>
						</tr>
					</tbody>
				</table>
			</div>

			<!-- submit  -->
			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>
		</form>
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">Please fill the form correctly.</p>
		<p v-if="submitStatus === 'PENDING'">Submitted...</p>
	</div>
</template>

<script setup>
import { useVuelidate } from '@vuelidate/core'
import { required } from '@vuelidate/validators'
import { statsService, accountService } from '~/services'

definePageMeta({ layout: 'admin' })

const route = useRoute()

const id = ref(route.params.edit)
const form = reactive({
	opponent: '',
	venue: '',
	referee: '',
	KO_time: '',
	comment: '',
	date: '',
	game_type_id: '',
	game_level: '',
	ptsFor: '',
	ptsAgn: '',
	game_image: '',
})
const players = ref([])
const gameTypes = ref([])
const suggestions = ref([])
const previousgames = ref([])
const previous_game_id = ref('')
const reset = ref(false)
const submitStatus = ref('Ok')
const error = ref('')

const rules = {
	opponent: { required },
	venue: { required },
	date: { required },
	KO_time: { required },
	game_type_id: { required },
	game_level: { required },
}
const v$ = useVuelidate(rules, form)

function returnToList() {
	navigateTo('/admin/game_player_stats')
}

// names and ids for autocompletes
function getAll() {
	accountService.getAll().then(
		(data) => {
			suggestions.value = data
		},
		(err) => {
			error.value = err
		}
	)
}

function getOne(gameId) {
	statsService.getOne(gameId).then((game) => {
		setGame(game)
	})
}

function setGame(g) {
	form.opponent = g.opponent
	form.venue = g.venue
	form.referee = g.referee
	form.KO_time = g.KO_time
	form.comment = g.comment
	form.date = g.dt
	form.game_type_id = g.game_type_id
	form.game_level = g.game_level
	form.ptsFor = g.ptsFor
	form.ptsAgn = g.ptsAgn
	form.game_image = g.game_image
}

function getGameTypes() {
	statsService.getGameTypes().then((gametypes) => {
		gameTypes.value = gametypes
	})
}

function getPlayers(gameId) {
	statsService.getPlayers(gameId).then((p) => {
		setPlayers(p)
	})
}

function setPreviousGameId(value) {
	previous_game_id.value = value
	getReplacePlayers(previous_game_id.value)
}

function getPreviousGames() {
	statsService.getPreviousGames(form.date).then(
		(data) => {
			previousgames.value = data
		},
		(err) => {
			error.value = err
		}
	)
}

function getReplacePlayers(gameId) {
	statsService.getPlayers(gameId).then((p) => {
		replacePlayers(p)
	})
}

function replacePlayers(p) {
	const list = []
	for (let i = 0; i < 23; i++) {
		const plr = p[i]
		list.push({
			position_id: plr.position_id,
			player_id: plr.player_id,
			pfn: plr.pfn ? plr.pfn : '',
			pln: plr.pln ? plr.pln : '',
			rfn: plr.rfn ? plr.pln : '',
			rln: plr.rln ? plr.rln : '',
			tries: '0',
			assists: '0',
			conv: '0',
			penk: '0',
			dgoal: '0',
			yellow: '0',
			red: '0',
			replaced_by: plr.replaced_by,
		})
	}
	players.value = list
}

function resetPlayers() {
	reset.value = !reset.value
	if (reset.value) {
		getPreviousGames()
	}
}

function setPlayers(p) {
	for (let i = 0; i < 23; i++) {
		const plr = p[i]
		players.value.push({
			position_id: plr.position_id,
			player_id: plr.player_id,
			pfn: plr.pfn ? plr.pfn : '',
			pln: plr.pln ? plr.pln : '',
			rfn: plr.rfn ? plr.rfn : '',
			rln: plr.rln ? plr.rln : '',
			tries: plr.tries,
			assists: plr.assists,
			conv: plr.conv,
			penk: plr.penk,
			dgoal: plr.dgoal,
			yellow: plr.yellow,
			red: plr.red,
			replaced_by: plr.replaced_by,
		})
	}
}

function setPlayerId(playerId, index) {
	players.value[index].player_id = playerId
}
function setReplacedById(playerId, index) {
	players.value[index].replaced_by = playerId
}

getPlayers(id.value) // get game info for players
getOne(id.value) // get game info
getGameTypes()
getAll()

function dispose(e) {
	if (e === 'submit') handleSubmit()
	else if (e === 'cancel') returnToList()
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	const { opponent, referee, venue, comment, date, KO_time, game_type_id, game_level, ptsFor, ptsAgn, game_image } =
		form
	statsService
		.editOne(
			id.value,
			opponent,
			referee,
			venue,
			comment,
			date,
			KO_time,
			game_type_id,
			game_level,
			ptsFor,
			ptsAgn,
			game_image,
			players.value
		)
		.then((account) => {
			if (!account?.error) {
				returnToList()
			} else {
				submitStatus.value = 'ERROR'
				error.value = account.error
			}
		})
}
</script>

<style lang="scss" scoped>
#roster-table {
	color: rgb(206, 206, 206);
}
#roster-tbody {
	background-color: rgb(240, 239, 239);
	color: rgb(71, 71, 71);
}
</style>
