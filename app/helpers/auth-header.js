// Authorization header with the saved JWT, or {} when not logged in.
// ($fetch sets Content-Type itself: JSON for objects, multipart for FormData.)
export function authHeader() {
	const user = JSON.parse(sessionStorage.getItem('auth'))
	if (user && user.token) {
		return { Authorization: 'Bearer ' + user.token }
	}
	return {}
}
