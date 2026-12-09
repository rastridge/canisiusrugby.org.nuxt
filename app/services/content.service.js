import { API, request } from './api'
import { authHeader } from '~/helpers'

export const contentService = {
	getAll,
	getCustomMenuItems,
	getOne,
	editOne,
	addOne,
	deleteOne,
	changeStatus,
}

// NO Authorization Required

function getAll() {
	const requestOptions = {
		url: `${API}/content`,
		method: 'GET',
	}
	return request(requestOptions)
}

function getCustomMenuItems() {
	const requestOptions = {
		url: `${API}/content/menu`,
		method: 'GET',
	}
	return request(requestOptions)
}

function getOne(id) {
	const requestOptions = {
		url: `${API}/content/${id}`,
		method: 'GET',
	}
	return request(requestOptions)
}

// YES Authorization Required

function addOne(
	content_name,
	content_body,
	content_order,
	content_release_dt,
	content_expire_dt
) {
	const requestOptions = {
		url: `${API}/content/add`,
		method: 'POST',
		headers: authHeader(),
		data: {
			content_name,
			content_body,
			content_order,
			content_release_dt,
			content_expire_dt,
		},
	}
	return request(requestOptions)
}

function editOne(
	id,
	content_name,
	content_body,
	content_order,
	content_release_dt,
	content_expire_dt
) {
	const requestOptions = {
		url: `${API}/content/edit`,
		method: 'POST',
		headers: authHeader(),
		data: {
			content_name,
			content_body,
			content_order,
			content_release_dt,
			content_expire_dt,
			id,
		},
	}
	// eslint-disable-next-line no-console
	// console.log('requestOptions', requestOptions.data)
	return request(requestOptions)
}

function deleteOne(id) {
	const requestOptions = {
		url: `${API}/content/delete/` + id,
		method: 'GET',
		headers: authHeader(),
	}
	return request(requestOptions)
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `${API}/content/status`,
		method: 'POST',
		headers: authHeader(),
		data: { id, status },
	}
	return request(requestOptions)
}
