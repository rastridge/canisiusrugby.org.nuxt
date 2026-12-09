import { API, request } from './api'
import { authHeader } from '~/helpers'

export const userService = {
	login,
	reset,
	getAll,
	getOne,
	editOne,
	addOne,
	getApps,
	getAppPerms,
	resetRequest,
	resetPassword,
	deleteOne,
	changeStatus,
}

// YES Authorization Required
// const auth = store.state.authentication.user

function getAll() {
	const requestOptions = {
		url: `${API}/users`,
		method: 'GET',
		headers: authHeader(),
	}
	return request(requestOptions)
}

function getOne(id) {
	const requestOptions = {
		url: `${API}/users/` + id,
		method: 'GET',
		headers: authHeader(),
	}
	return request(requestOptions)
}
function resetPassword(user, pass) {
	const requestOptions = {
		url: `${API}/users/resetpassword`,
		method: 'POST',
		data: { user, pass },
	}
	return request(requestOptions)
}

function resetRequest(username) {
	const requestOptions = {
		url: `${API}/users/resetrequest`,
		method: 'POST',
		data: { username },
	}
	return request(requestOptions)
}

function deleteOne(id) {
	const requestOptions = {
		url: `${API}/users/delete/` + id,
		method: 'GET',
		headers: authHeader(),
	}
	return request(requestOptions)
}

function editOne(id, username, password, email, perms) {
	const requestOptions = {
		url: `${API}/users/edit`,
		method: 'POST',
		headers: authHeader(),
		data: { id, username, password, email, perms },
	}
	return request(requestOptions)
}

function addOne(username, password, email) {
	const requestOptions = {
		url: `${API}/users/add`,
		method: 'POST',
		headers: authHeader(),
		data: { username, password, email },
	}
	return request(requestOptions)
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `${API}/users/status`,
		method: 'POST',
		headers: authHeader(),
		data: { id, status },
	}
	return request(requestOptions)
}

function getApps() {
	const requestOptions = {
		url: `${API}/users/apps`,
		method: 'GET',
		headers: authHeader(),
	}
	return request(requestOptions)
}

function getAppPerms() {
	const requestOptions = {
		url: `${API}/users/perms`,
		method: 'POST',
		headers: authHeader(),
		data: {},
	}
	return request(requestOptions)
}

// NO Authorization Required

function login(username, password) {
	const requestOptions = {
		url: `${API}/users/authenticate`,
		method: 'POST',
		data: { username, password },
	}
	return request(requestOptions)
}

function reset(username, email) {
	const requestOptions = {
		url: `${API}/users/reset`,
		method: 'POST',
		data: { username, email },
	}
	return request(requestOptions)
}
