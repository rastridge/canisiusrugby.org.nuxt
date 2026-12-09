import { API, request } from './api'
import { authHeader } from '~/helpers'

export const contributionService = {
	getAll,
	getYearContributions,
	getTopContributors,
	getTotal,
	getAllCurrent,
	getPrevious,
	getOne,
	editOne,
	addOne,
	deleteOne,
	changeStatus
}

// NO Authorization Required

function getAll() {
	const requestOptions = {
		url: `${API}/contributions`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getYearContributions(yr) {
	const requestOptions = {
		url: `${API}/contributions/year/${yr}`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getTotal(yr) {
	const requestOptions = {
		url: `${API}/contributions/total/${yr}`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getAllCurrent() {
	const requestOptions = {
		url: `${API}/contributions/current`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getTopContributors() {
	const requestOptions = {
		url: `${API}/contributions/top`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getOne(id) {
	const requestOptions = {
		url: `${API}/contributions/${id}`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getPrevious(id) {
	const requestOptions = {
		url: `${API}/contributions/previous/${id}`,
		method: 'GET'
	}
	return request(requestOptions)
}

// YES Authorization Required

function addOne(
	account_id,
	contribution_date,
	contribution_amount,
	contribution_showName,
	contribution_showAmount,
	contribution_comment
) {
	const requestOptions = {
		url: `${API}/contributions/add`,
		method: 'POST',
		headers: authHeader(),
		data: {
			account_id,
			contribution_date,
			contribution_amount,
			contribution_showName,
			contribution_showAmount,
			contribution_comment
		}
	}
	return request(requestOptions)
}

function editOne(
	contribution_date,
	contribution_amount,
	contribution_showName,
	contribution_showAmount,
	contribution_comment,
	id
) {
	const requestOptions = {
		url: `${API}/contributions/edit`,
		method: 'POST',
		headers: authHeader(),
		data: {
			contribution_date,
			contribution_amount,
			contribution_showName,
			contribution_showAmount,
			contribution_comment,
			id
		}
	}
	return request(requestOptions)
}

function deleteOne(id) {
	const requestOptions = {
		url: `${API}/contributions/delete/` + id,
		method: 'GET',
		headers: authHeader()
	}
	return request(requestOptions)
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `${API}/contributions/status`,
		method: 'POST',
		headers: authHeader(),
		data: { id, status }
	}
	return request(requestOptions)
}
