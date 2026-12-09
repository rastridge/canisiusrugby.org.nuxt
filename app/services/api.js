import { authHeader } from '~/helpers'

// Base path of the Nitro API routes in server/api
export const API = '/api'

/**
 * Call the Nitro API with $fetch. Accepts the same option shape the services
 * used with axios ({ url, method, headers, data }) so their signatures are
 * unchanged. Resolves with the response body; rejects with the server's error
 * message string (what the old handleError helper produced).
 */
export async function request({ url, method = 'GET', headers = {}, data, responseType }) {
	try {
		return await $fetch(url, {
			// service urls are relative to the API: '/news' -> '/api/news'
			baseURL: API,
			method,
			// the JWT is sent whenever the admin is logged in
			headers: { ...authHeader(), ...headers },
			body: data,
			responseType,
		})
	} catch (error) {
		throw error?.data?.message || error?.statusMessage || error?.message || 'Request failed'
	}
}
