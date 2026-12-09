import { API, request } from './api'
import { authHeader } from '~/helpers'

export const newsletterService = {
	getAll,
	getAllList,
	getOne,
	trackOne,
	editOne,
	deleteOne,
	addOne,
	getRecipientTypes,
	sendNewsletter,
	changeStatus,
}

// NO Authorization Required

function getAll() {
	const requestOptions = {
		url: `${API}/newsletters`,
		method: 'GET',
	}
	return request(requestOptions)
}
function getAllList() {
	const requestOptions = {
		url: `${API}/newsletters/list`,
		method: 'GET',
	}
	return request(requestOptions)
}

function getOne(id) {
	const requestOptions = {
		url: `${API}/newsletters/` + id,
		method: 'GET',
	}
	return request(requestOptions)
}

function trackOne() {
	const requestOptions = {
		url: `${API}/newsletters/track`,
		method: 'GET',
	}
	return request(requestOptions)
}

// YES Authorization Required

function addOne(
	newsletter_recipient_type_id,
	admin_user_id,
	newsletter_subject,
	newsletter_body_text,
	newsletter_body_html,
	newsletter_sent,
	newsletter_send,
	newsletter_send_complete,
	newsletter_send_status
) {
	const requestOptions = {
		url: `${API}/newsletters/add`,
		method: 'POST',
		headers: authHeader(),
		data: {
			newsletter_recipient_type_id,
			admin_user_id,
			newsletter_subject,
			newsletter_body_text,
			newsletter_body_html,
			newsletter_sent,
			newsletter_send,
			newsletter_send_complete,
			newsletter_send_status,
		},
	}
	return request(requestOptions)
}

function editOne(
	id,
	newsletter_recipient_type_id,
	admin_user_id,
	newsletter_subject,
	newsletter_body_text,
	newsletter_body_html,
	newsletter_sent,
	newsletter_send,
	newsletter_send_complete,
	newsletter_send_status
) {
	const requestOptions = {
		url: `${API}/newsletters/edit`,
		method: 'POST',
		headers: authHeader(),
		data: {
			id,
			newsletter_recipient_type_id,
			admin_user_id,
			newsletter_subject,
			newsletter_body_text,
			newsletter_body_html,
			newsletter_sent,
			newsletter_send,
			newsletter_send_complete,
			newsletter_send_status,
		},
	}
	return request(requestOptions)
}

function deleteOne(id) {
	const requestOptions = {
		url: `${API}/newsletters/delete/` + id,
		method: 'GET',
		headers: authHeader(),
	}
	return request(requestOptions)
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `${API}/newsletters/status`,
		method: 'POST',
		headers: authHeader(),
		data: { id, status },
	}
	return request(requestOptions)
}

function getRecipientTypes() {
	const requestOptions = {
		url: `${API}/newsletters/recipienttypes`,
		method: 'GET',
		headers: authHeader(),
	}
	return request(requestOptions)
}

function sendNewsletter(
	id,
	newsletter_subject,
	newsletter_body_html,
	recipients
) {
	const requestOptions = {
		url: `${API}/newsletters/send`,
		method: 'POST',
		headers: authHeader(),
		data: {
			id,
			newsletter_subject,
			newsletter_body_html,
			recipients,
		},
	}
	// eslint-disable-next-line no-console
	// console.log({ requestOptions })
	return request(requestOptions)
}
