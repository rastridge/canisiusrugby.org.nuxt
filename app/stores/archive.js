// remembers the selected year between visits
export const useArchiveStore = defineStore('archive', {
	state: () => ({ year: null }),
})
