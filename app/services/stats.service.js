import { API, request } from './api'
import { authHeader } from '~/helpers'

export const statsService = {
	getAll,
	getYear,
	getAllCurrent,
	getPlayerStats,
	playerGamesPlayed,
	getTeamStats,
	getTeamStatsTotal,
	getPreviousGames,
	getGameTypes,
	getOne,
	getAdjacent,
	editOne,
	addOne,
	deleteOne,
	changeStatus,
	getPlayers, // from a game
}

// NO Authorization Required

function getAll() {
	const requestOptions = {
		url: `${API}/stats`,
		method: 'GET',
	}
	return request(requestOptions)
}

function getYear(yr) {
	const requestOptions = {
		url: `${API}/stats/year/${yr}`,
		method: 'GET',
	}
	return request(requestOptions)
}

function getGameTypes() {
	const requestOptions = {
		url: `${API}/stats/gametypes`,
		method: 'GET',
	}
	return request(requestOptions)
}

function getAllCurrent() {
	const requestOptions = {
		url: `${API}/stats/current`,
		method: 'GET',
	}
	return request(requestOptions)
}

function getOne(id) {
	const requestOptions = {
		url: `${API}/stats/` + id,
		method: 'GET',
	}
	return request(requestOptions)
}

function getPlayers(id) {
	const requestOptions = {
		url: `${API}/stats/players/` + id,
		method: 'GET',
	}
	return request(requestOptions)
}

function getPlayerStats(id) {
	const requestOptions = {
		url: `${API}/stats/playerstats/` + id,
		method: 'GET',
	}
	return request(requestOptions)
}

function playerGamesPlayed(id) {
	const requestOptions = {
		url: `${API}/stats/playergames/` + id,
		method: 'GET',
	}
	return request(requestOptions)
}

function getTeamStats() {
	const requestOptions = {
		url: `${API}/stats/teamstats`,
		method: 'GET',
	}
	return request(requestOptions)
}

function getTeamStatsTotal() {
	const requestOptions = {
		url: `${API}/stats/teamstatstotal`,
		method: 'GET',
	}
	return request(requestOptions)
}

function getPreviousGames(id) {
	const requestOptions = {
		url: `${API}/stats/previous/` + id,
		method: 'GET',
	}
	return request(requestOptions)
}

function getAdjacent(direction) {
	const requestOptions = {
		url: `${API}/stats/adjacent/${direction}`,
		method: 'GET',
	}
	return request(requestOptions)
}

// YES Authorization Required

function addOne(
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
	players
) {
	const requestOptions = {
		url: `${API}/stats/add`,
		method: 'POST',
		headers: authHeader(),
		data: {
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
			players,
		},
	}
	return request(requestOptions)
}

function editOne(
	id,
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
	players
) {
	const requestOptions = {
		url: `${API}/stats/edit`,
		method: 'POST',
		headers: authHeader(),
		data: {
			id,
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
			players,
		},
	}
	return request(requestOptions)
}

function deleteOne(id) {
	const requestOptions = {
		url: `${API}/stats/delete/` + id,
		method: 'GET',
		headers: authHeader(),
	}
	return request(requestOptions)
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `${API}/stats/status`,
		method: 'POST',
		headers: authHeader(),
		data: { id, status },
	}
	return request(requestOptions)
}
