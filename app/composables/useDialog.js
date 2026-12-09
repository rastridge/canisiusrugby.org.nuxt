/**
 * Global button dialog (replaces vue-js-modal's `this.$modal.show('dialog', ...)`).
 * Rendered once by <AppDialog /> in app.vue.
 *
 *   const dialog = useDialog()
 *   dialog.show({ title, text, buttons: [{ title, handler, default }] })
 *   dialog.hide()
 */
export function useDialog() {
	const state = useState('app-dialog', () => ({ open: false, title: '', text: '', buttons: [] }))
	return {
		state,
		show({ title = '', text = '', buttons = [] } = {}) {
			state.value = { open: true, title, text, buttons }
		},
		hide() {
			state.value = { ...state.value, open: false }
		},
	}
}
