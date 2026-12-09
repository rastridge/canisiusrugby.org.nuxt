import { API, request } from "./api";
import { authHeader } from "~/helpers";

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
};

// YES Authorization Required
// const auth = store.state.authentication.user

function getAll() {
	const requestOptions = {
		url: `/users`,
		method: "GET",
		headers: authHeader(),
	};
	return request(requestOptions);
}

function getOne(id) {
	const requestOptions = {
		url: `/users/` + id,
		method: "GET",
		headers: authHeader(),
	};
	return request(requestOptions);
}
function resetPassword(user, pass) {
	const requestOptions = {
		url: `/users/resetpassword`,
		method: "POST",
		data: { user, pass },
	};
	return request(requestOptions);
}

function resetRequest(username) {
	const requestOptions = {
		url: `/users/resetrequest`,
		method: "POST",
		data: { username },
	};
	return request(requestOptions);
}

function deleteOne(id) {
	const requestOptions = {
		url: `/users/delete/` + id,
		method: "GET",
		headers: authHeader(),
	};
	return request(requestOptions);
}

function editOne(id, username, password, email, perms) {
	const requestOptions = {
		url: `/users/edit`,
		method: "POST",
		headers: authHeader(),
		data: { id, username, password, email, perms },
	};
	return request(requestOptions);
}

function addOne(username, password, email) {
	const requestOptions = {
		url: `/users/add`,
		method: "POST",
		headers: authHeader(),
		data: { username, password, email },
	};
	return request(requestOptions);
}

function changeStatus(id, status) {
	const requestOptions = {
		url: `/users/status`,
		method: "POST",
		headers: authHeader(),
		data: { id, status },
	};
	return request(requestOptions);
}

function getApps() {
	const requestOptions = {
		url: `/users/apps`,
		method: "GET",
		headers: authHeader(),
	};
	return request(requestOptions);
}

function getAppPerms() {
	const requestOptions = {
		url: `/users/perms`,
		method: "POST",
		headers: authHeader(),
		data: {},
	};
	return request(requestOptions);
}

// NO Authorization Required

function login(username, password) {
	const requestOptions = {
		url: `/users/authenticate`,
		method: "POST",
		data: { username, password },
	};
	return request(requestOptions);
}

function reset(username, email) {
	const requestOptions = {
		url: `/users/reset`,
		method: "POST",
		data: { username, email },
	};
	return request(requestOptions);
}
