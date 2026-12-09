import { API, request } from "./api";
import { authHeader } from "~/helpers";

export const clubhouseService = {
	getAll,
	getOne,
	editOne,
	addOne,
	deleteOne,
	changeStatus,
};

// NO Authorization Required

function getAll() {
	const requestOptions = {
		url: `/clubhouse`,
		method: "GET",
	};
	return request(requestOptions);
}

function getOne(id) {
	const requestOptions = {
		url: `/clubhouse/${id}`,
		method: "GET",
	};
	return request(requestOptions);
}

// YES Authorization Required

function addOne(
	clubhouse_title,
	clubhouse_description,
	clubhouse_filepath,
	clubhouse_category,
	clubhouse_owner,
	clubhouse_date,
) {
	const requestOptions = {
		url: `/clubhouse/add`,
		method: "POST",
		headers: authHeader(),
		data: {
			clubhouse_title,
			clubhouse_description,
			clubhouse_filepath,
			clubhouse_category,
			clubhouse_owner,
			clubhouse_date,
		},
	};
	return request(requestOptions);
}

function editOne(
	id,
	clubhouse_title,
	clubhouse_description,
	clubhouse_filepath,
	clubhouse_category,
	clubhouse_owner,
	clubhouse_date,
) {
	const requestOptions = {
		url: `/clubhouse/edit`,
		method: "POST",
		headers: authHeader(),
		data: {
			clubhouse_title,
			clubhouse_description,
			clubhouse_filepath,
			clubhouse_category,
			clubhouse_owner,
			clubhouse_date,
			id,
		},
	};
	return request(requestOptions);
}

function deleteOne(id) {
	const requestOptions = {
		url: `/clubhouse/delete/` + id,
		method: "GET",
		headers: authHeader(),
	};
	return request(requestOptions);
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `/clubhouse/status`,
		method: "POST",
		headers: authHeader(),
		data: { id, status },
	};
	return request(requestOptions);
}
