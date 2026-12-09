import { API, request } from './api'
import { authHeader } from '~/helpers'

export const smsService = {
	getAll,
	getOne,
	editOne,
	sendSMS,
	addOne,
	deleteOne,
	changeStatus
}

// NO Authorization Required

function getAll() {
	const requestOptions = {
		url: `${API}/sms`,
		method: 'GET'
	}
	return request(requestOptions)
}

function getOne(id) {
	const requestOptions = {
		url: `${API}/sms/${id}`,
		method: 'GET'
	}
	return request(requestOptions)
}

// YES Authorization Required

function addOne(sms_member_type_id, sms_subject, sms_body_text) {
	const requestOptions = {
		url: `${API}/sms/add`,
		method: 'POST',
		headers: authHeader(),
		data: {
			sms_member_type_id,
			sms_subject,
			sms_body_text
		}
	}
	return request(requestOptions)
}

function editOne(id, sms_member_type_id, sms_subject, sms_body_text) {
	const requestOptions = {
		url: `${API}/sms/edit`,
		method: 'POST',
		headers: authHeader(),
		data: {
			sms_member_type_id,
			sms_subject,
			sms_body_text,
			id
		}
	}
	return request(requestOptions)
}

function sendSMS(id, sms_body_text, sms_recipients) {
	const requestOptions = {
		url: `${API}/sms/send`,
		method: 'POST',
		headers: authHeader(),
		data: {
			id,
			sms_body_text,
			sms_recipients
		}
	}
	return request(requestOptions)
}

function deleteOne(id) {
	const requestOptions = {
		url: `${API}/sms/delete/` + id,
		method: 'GET',
		headers: authHeader()
	}
	return request(requestOptions)
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `${API}/sms/status`,
		method: 'POST',
		headers: authHeader(),
		data: { id, status }
	}
	return request(requestOptions)
}
