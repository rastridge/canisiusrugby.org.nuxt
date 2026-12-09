import { API, request } from './api'
import { authHeader } from '~/helpers'

export const paymentsService = {
	getAll,
	getCurrent,
	getOne,
	editOne,
	addOne,
	deleteOne,
	changeStatus
}

// NO Authorization Required

function getAll() {
	const requestOptions = {
		url: `${API}/payments`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getCurrent() {
	const requestOptions = {
		url: `${API}/payments/current`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getOne(id) {
	const requestOptions = {
		url: `${API}/payments/${id}`,
		method: 'GET'
	}
	return request(requestOptions)
}

// YES Authorization Required

function addOne(
	payment_title,
	payment_description,
	payment_paypal_button,
	release_dt,
	expire_dt
) {
	const requestOptions = {
		url: `${API}/payments/add`,
		method: 'POST',
		headers: authHeader(),
		data: {
			payment_title,
			payment_description,
			payment_paypal_button,
			release_dt,
			expire_dt
		}
	}
	return request(requestOptions)
}

function editOne(
	id,
	payment_title,
	payment_description,
	payment_paypal_button,
	release_dt,
	expire_dt
) {
	const requestOptions = {
		url: `${API}/payments/edit`,
		method: 'POST',
		headers: authHeader(),
		data: {
			payment_title,
			payment_description,
			payment_paypal_button,
			release_dt,
			expire_dt,
			id
		}
	}
	return request(requestOptions)
}

function deleteOne(id) {
	const requestOptions = {
		url: `${API}/payments/delete/${id}`,
		method: 'GET',
		headers: authHeader()
	}
	return request(requestOptions)
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `${API}/payments/status`,
		method: 'POST',
		headers: authHeader(),
		data: { id, status }
	}
	return request(requestOptions)
}
