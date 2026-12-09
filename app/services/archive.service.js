import { API, request } from "./api";
import { authHeader } from "~/helpers";

export const archiveService = {
	getAll,
	getOne,
	editOne,
	addOne,
	setDoc,
	deleteOne,
	changeStatus,
};

// NO Authorization Required

function setDoc(file) {
	const fD = new FormData();
	fD.append("file", file);

	const requestOptions = {
		url: `/archive/doc`,
		method: "POST",
		data: fD,
	};
	return request(requestOptions);
}

function getAll() {
	const requestOptions = {
		url: `/archive`,
		method: "GET",
	};
	return request(requestOptions);
}

function getOne(id) {
	const requestOptions = {
		url: `/archive/${id}`,
		method: "GET",
	};
	return request(requestOptions);
}

// YES Authorization Required

function addOne(
	archive_title,
	archive_description,
	archive_filepath,
	archive_date,
) {
	const requestOptions = {
		url: `/archive/add`,
		method: "POST",
		headers: authHeader(),
		data: {
			archive_title,
			archive_description,
			archive_filepath,
			archive_date,
		},
	};
	return request(requestOptions);
}

function editOne(
	id,
	archive_title,
	archive_description,
	archive_filepath,
	archive_date,
) {
	const requestOptions = {
		url: `/archive/edit`,
		method: "POST",
		headers: authHeader(),
		data: {
			archive_title,
			archive_description,
			archive_filepath,
			archive_date,
			id,
		},
	};
	return request(requestOptions);
}

function deleteOne(id) {
	const requestOptions = {
		url: `/archive/delete/` + id,
		method: "GET",
		headers: authHeader(),
	};
	return request(requestOptions);
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `/archive/status`,
		method: "POST",
		headers: authHeader(),
		data: { id, status },
	};
	return request(requestOptions);
}
