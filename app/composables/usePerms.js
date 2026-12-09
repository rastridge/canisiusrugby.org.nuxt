/**
 * Admin page permissions for `app` (replaces the old getPerms(this) helper).
 * Returns refs: editable, addable, deleteable, statusable, viewable.
 * Redirects to /admin when the logged-in user has no permission for the app.
 */
export function usePerms(app) {
	const perms = reactive({
		editable: false,
		addable: false,
		deleteable: false,
		statusable: false,
		viewable: true,
	})
	const user = JSON.parse(sessionStorage.getItem('auth'))
	const perm = user?.perms?.find((u) => u.admin_app_name === app)?.admin_perm
	if (perm === 3) {
		perms.editable = true
		perms.addable = true
		perms.deleteable = true
		perms.statusable = true
	} else if (perm === 2) {
		perms.addable = true
	} else if (perm === 1) {
		perms.viewable = true
	} else {
		navigateTo('/admin')
	}
	return toRefs(perms)
}
