import { API, request } from "./api";
import { authHeader } from "~/helpers";

export const paymentsService = {
	getAll,
	getCurrent,
	getOne,
	editOne,
	addOne,
	deleteOne,
	changeStatus,
};

// NO Authorization Required

function getAll() {
	const requestOptions = {
		url: `/payments`,
		method: "GET",
	};
	return request(requestOptions);
}

function getCurrent() {
	const requestOptions = {
		url: `/payments/current`,
		method: "GET",
	};
	return request(requestOptions);
}

function getOne(id) {
	const requestOptions = {
		url: `/payments/${id}`,
		method: "GET",
	};
	return request(requestOptions);
}

// YES Authorization Required

function addOne(
	payment_title,
	payment_description,
	payment_paypal_button,
	release_dt,
	expire_dt,
) {
	const requestOptions = {
		url: `/payments/add`,
		method: "POST",
		headers: authHeader(),
		data: {
			payment_title,
			payment_description,
			payment_paypal_button,
			release_dt,
			expire_dt,
		},
	};
	return request(requestOptions);
}

function editOne(
	id,
	payment_title,
	payment_description,
	payment_paypal_button,
	release_dt,
	expire_dt,
) {
	const requestOptions = {
		url: `/payments/edit`,
		method: "POST",
		headers: authHeader(),
		data: {
			payment_title,
			payment_description,
			payment_paypal_button,
			release_dt,
			expire_dt,
			id,
		},
	};
	return request(requestOptions);
}

function deleteOne(id) {
	const requestOptions = {
		url: `/payments/delete/${id}`,
		method: "GET",
		headers: authHeader(),
	};
	return request(requestOptions);
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `/payments/status`,
		method: "POST",
		headers: authHeader(),
		data: { id, status },
	};
	return request(requestOptions);
}
