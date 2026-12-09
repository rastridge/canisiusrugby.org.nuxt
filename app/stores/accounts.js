// remembers the member list filters between visits
export const useAccountsStore = defineStore('accounts', {
	state: () => ({ type: null, alpha: null, data: null }),
})
