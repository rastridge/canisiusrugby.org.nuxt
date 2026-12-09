<template>
	<div class="stats">
		<CommonHeader :title="opponent" />
		<div style="background-color: #fff">
			<div class="table-responsive-md">
				<table class="table table-sm table-bordered text-nowrap">
					<tbody>
						<tr>
							<td>
								<strong
									>Date - {{ $moment(date).format('ddd, MMM D YYYY') }}
								</strong>
							</td>
						</tr>
						<tr>
							<td>
								Kickoff -
								{{ KO_time }}
							</td>
						</tr>
						<tr>
							<td>
								Game level -
								{{ getGameLevelCode(game_level) }}
							</td>
						</tr>
						<tr>
							<td>
								Result -
								{{ getResultCode(ptsFor, ptsAgn) }}
								{{ ptsFor }} -
								{{ ptsAgn }}
							</td>
						</tr>
						<tr>
							<td>Venue - {{ venue }}</td>
						</tr>
						<tr>
							<td>Game type - {{ game_type }}</td>
						</tr>
					</tbody>
				</table>
			</div>
			<div v-if="players" class="table-responsive-md">
				<table class="table table-sm table-bordered text-nowrap">
					<thead>
						<tr>
							<th>Pos</th>
							<th>Player</th>
							<th>Tries</th>
							<th>Assts</th>
							<th>Conv</th>
							<th>PenK</th>
							<th>DropG</th>
							<th>Yel</th>
							<th>Red</th>
							<th>Replaced by</th>
						</tr>
					</thead>
					<tbody>
						<tr v-for="player in players" :key="player.position_id">
							<td>{{ player.position_id }}</td>
							<td>{{ player.pfn }} {{ player.pln }}</td>
							<td>{{ player.tries ? player.tries : '' }}</td>
							<td>{{ player.assists ? player.assists : '' }}</td>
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
		</div>
	</div>
</template>

<script setup>
import moment from 'moment'
import { statsService } from '~/services'

const route = useRoute()

const id = route.params.id
const players = ref(null)
const opponent = ref('')
const venue = ref('')
const referee = ref('')
const KO_time = ref('')
const comment = ref('')
const date = ref('')
const game_type = ref('')
const game_level = ref('')
const ptsFor = ref('')
const ptsAgn = ref('')
const game_image = ref('')

function getOne(gameId) {
	statsService.getOne(gameId).then((game) => {
		setGame(game)
	})
}

function setGame(g) {
	opponent.value = g.opponent
	venue.value = g.venue
	referee.value = g.referee
	KO_time.value = g.KO_time
	comment.value = g.comment
	date.value = g.date
	game_type.value = g.game_type
	game_level.value = g.game_level
	ptsFor.value = g.ptsFor
	ptsAgn.value = g.ptsAgn
	game_image.value = g.game_image
}

function getPlayers(game_id) {
	statsService.getPlayers(game_id).then((p) => {
		players.value = p
	})
}

// note: called with game_level (as before), so the year checks run against that value
function getGameLevelCode(d) {
	const Year = parseInt(moment(d).format('YYYY'))
	const gl = game_level.value
	let level = ''

	if (Year === 2007 || Year === 2008 || Year === 2009 || Year === 2011) {
		if (gl === 'A') {
			level = 'D1'
		} else if (gl === 'B') {
			level = 'D3'
		} else {
			level = gl
		}
	} else if (Year === 2010 || Year === 2013 || Year === 2014 || Year === 2015) {
		if (gl === 'A') {
			level = 'D2'
		} else if (gl === 'B') {
			level = 'D3'
		} else {
			level = gl
		}
	} else if (Year === 2012) {
		if (gl === 'A') {
			level = 'D1'
		} else if (gl === 'B') {
			level = 'D2'
		} else {
			level = gl
		}
	} else if (gl === 'A') {
		level = 'A'
	} else if (gl === 'B') {
		level = 'B'
	} else if (gl === 'C') {
		level = 'C'
	} else {
		level = gl
	}
	return level
}

function getResultCode(pf, pa) {
	let code = ''
	if (pf !== 0 || pa !== 0) {
		if (pf > pa) {
			code = 'W'
		} else if (pf < pa) {
			code = 'L'
		} else {
			code = 'T' // else both 0 show nothin
		}
	}
	return code
}

getOne(id) // get game info
getPlayers(id) // get game info for players
</script>
