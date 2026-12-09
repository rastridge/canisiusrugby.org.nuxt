export const useAlertStore = defineStore('alert', () => {
	const type = ref(null)
	const message = ref(null)

	function success(msg) {
		type.value = 'alert-success'
		message.value = msg
	}
	function error(msg) {
		type.value = 'alert-danger'
		message.value = msg
	}
	function clear() {
		type.value = null
		message.value = null
	}

	return { type, message, success, error, clear }
})
