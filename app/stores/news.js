// remembers the selected year between visits
export const useNewsStore = defineStore('news', {
	state: () => ({ year: null }),
})
