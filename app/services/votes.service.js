import { API, request } from './api'
import { authHeader } from '~/helpers'

export const votesService = {
	getAll,
	getOne,
	editOne,
	addOne,
	getAllChoices,
	getUsedChoices,
	getQuestions,
	answerQuestions,
	sendBallot,
	registerBallot,
	deleteOne,
	changeStatus
}

// NO Authorization Required

function getAll() {
	const requestOptions = {
		url: `${API}/votes`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getOne(id) {
	const requestOptions = {
		url: `${API}/votes/${id}`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getAllChoices(id) {
	const requestOptions = {
		url: `${API}/votes/allchoices/${id}`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getUsedChoices() {
	const requestOptions = {
		url: `${API}/votes/usedchoices`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getQuestions(account_email) {
	const requestOptions = {
		url: `${API}/votes/questions/${account_email}`,
		method: 'GET'
	}
	return request(requestOptions)
}

function answerQuestions(account_email, vote_question, choices) {}

function registerBallot(account_email, answers) {
	const requestOptions = {
		url: `${API}/votes/registerballot`,
		method: 'POST',
		data: { account_email, answers }
	}
	return request(requestOptions)
}

// YES Authorization Required

function addOne(vote_question, choices) {
	const requestOptions = {
		url: `${API}/votes/add`,
		method: 'POST',
		headers: authHeader(),
		data: { vote_question, choices }
	}
	return request(requestOptions)
}

function editOne(id, vote_question, choices) {
	const requestOptions = {
		url: `${API}/votes/edit`,
		method: 'POST',
		headers: authHeader(),
		data: { vote_question, choices, id }
	}
	return request(requestOptions)
}

function sendBallot(email) {
	const requestOptions = {
		url: `${API}/votes/sendballot`,
		method: 'POST',
		data: { email }
	}
	return request(requestOptions)
}

function deleteOne(id) {
	const requestOptions = {
		url: `${API}/votes/delete/` + id,
		method: 'GET',
		headers: authHeader()
	}
	return request(requestOptions)
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `${API}/votes/status`,
		method: 'POST',
		headers: authHeader(),
		data: { id, status }
	}
	return request(requestOptions)
}
