import { API, request } from './api'
import { authHeader } from '~/helpers'

export const sponsorService = {
	getAll,
	getAllCurrent,
	getOne,
	editOne,
	addOne,
	deleteOne,
	changeStatus
}

// NO Authorization Required

function getAll() {
	const requestOptions = {
		url: `${API}/sponsors`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getAllCurrent() {
	const requestOptions = {
		url: `${API}/sponsors/current`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getOne(id) {
	const requestOptions = {
		url: `${API}/sponsors/${id}`,
		method: 'GET'
	}
	return request(requestOptions)
}

// YES Authorization Required

function addOne(
	ad_client_name,
	ad_client_contact,
	ad_client_email,
	ad_client_phone,
	ad_client_website,
	ad_image_path
) {
	const requestOptions = {
		url: `${API}/sponsors/add`,
		method: 'POST',
		headers: authHeader(),
		data: {
			ad_client_name,
			ad_client_contact,
			ad_client_email,
			ad_client_phone,
			ad_client_website,
			ad_image_path
		}
	}
	return request(requestOptions)
}

function editOne(
	ad_client_name,
	ad_client_contact,
	ad_client_email,
	ad_client_phone,
	ad_client_website,
	ad_image_path,
	id
) {
	const requestOptions = {
		url: `${API}/sponsors/edit`,
		method: 'POST',
		headers: authHeader(),
		data: {
			ad_client_name,
			ad_client_contact,
			ad_client_email,
			ad_client_phone,
			ad_client_website,
			ad_image_path,
			id
		}
	}
	return request(requestOptions)
}

function deleteOne(id) {
	const requestOptions = {
		url: `${API}/sponsors/delete/` + id,
		method: 'GET',
		headers: authHeader()
	}
	return request(requestOptions)
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `${API}/sponsors/status`,
		method: 'POST',
		headers: authHeader(),
		data: { id, status }
	}
	return request(requestOptions)
}
