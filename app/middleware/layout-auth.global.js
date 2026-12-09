// Replaces the Nuxt 2 layout middleware:
//  - pages using the 'admin' layout require a saved login (else go home)
//  - all other layouts clear the saved login (old 'noauth' middleware)
export default defineNuxtRouteMiddleware((to) => {
	const layout = to.meta.layout ?? 'default'
	if (layout === 'admin') {
		if (!useAuthStore().restore()) {
			return navigateTo('/')
		}
	} else {
		sessionStorage.removeItem('auth')
		const auth = useAuthStore()
		auth.user = null
		auth.status = {}
	}
})
