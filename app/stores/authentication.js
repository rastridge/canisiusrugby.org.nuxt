import { userService } from '~/services'

// Logged-in admin user. Persisted in sessionStorage under 'auth' (the JWT is
// read from there by authHeader() for API calls).
export const useAuthStore = defineStore('authentication', () => {
	const status = ref({ loggedIn: false })
	const user = ref(null)

	/** Restore the session saved by login(); returns true when logged in. */
	function restore() {
		const saved = JSON.parse(sessionStorage.getItem('auth'))
		if (saved) {
			status.value = { loggedIn: true }
			user.value = saved
		}
		return !!saved
	}

	async function login(username, password) {
		const alert = useAlertStore()
		status.value = { loggingIn: true }
		user.value = { username }
		try {
			const result = await userService.login(username, password)
			if (!result) throw new Error('Login failed')
			status.value = { loggedIn: true }
			user.value = result
			sessionStorage.setItem('auth', JSON.stringify(result))
			alert.success('Login successful')
			await navigateTo('/admin/accounts/men')
		} catch {
			status.value = {}
			user.value = null
			alert.error('Login failed')
		}
	}

	async function logout() {
		useAlertStore().clear()
		status.value = {}
		user.value = null
		sessionStorage.removeItem('auth')
		await navigateTo('/')
	}

	return { status, user, restore, login, logout }
})
