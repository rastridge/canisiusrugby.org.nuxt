import { API, request } from './api'
import { authHeader } from '~/helpers'

export const supportingaccountsService = {
	getAll,
	getAllCurrent,
	getOne,
	editOne,
	deleteOne,
	addOne,
	changeStatus,
}

// NO Authorization Required

function getAll() {
	const requestOptions = {
		url: `${API}/supportingaccounts`,
		method: 'GET',
	}
	return request(requestOptions)
}

function getAllCurrent() {
	const requestOptions = {
		url: `${API}/supportingaccounts/current`,
		method: 'GET',
	}
	return request(requestOptions)
}

function getOne(id) {
	const requestOptions = {
		url: `${API}/supportingaccounts/${id}`,
		method: 'GET',
	}
	return request(requestOptions)
}

// YES Authorization Required

function addOne(
	supportingApp_name,
	supportingApp_description,
	supportingApp_url,
	supportingApp_owner,
	supportingApp_username,
	supportingApp_password
) {
	const requestOptions = {
		url: `${API}/supportingaccounts/add`,
		method: 'POST',
		headers: authHeader(),
		data: {
			supportingApp_name,
			supportingApp_description,
			supportingApp_url,
			supportingApp_owner,
			supportingApp_username,
			supportingApp_password,
		},
	}
	return request(requestOptions)
}

function deleteOne(id) {
	const requestOptions = {
		url: `${API}/supportingaccounts/delete/${id}`,
		method: 'GET',
		headers: authHeader(),
	}
	return request(requestOptions)
}

function editOne(
	id,
	supportingApp_name,
	supportingApp_description,
	supportingApp_url,
	supportingApp_owner,
	supportingApp_username,
	supportingApp_password
) {
	const requestOptions = {
		url: `${API}/supportingaccounts/edit`,
		method: 'POST',
		headers: authHeader(),
		data: {
			id,
			supportingApp_name,
			supportingApp_description,
			supportingApp_url,
			supportingApp_owner,
			supportingApp_username,
			supportingApp_password,
		},
	}
	return request(requestOptions)
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `${API}/supportingaccounts/status`,
		method: 'POST',
		headers: authHeader(),
		data: { id, status },
	}
	return request(requestOptions)
}
