// remembers the selected year between visits
export const useNewslettersStore = defineStore('newsletters', {
	state: () => ({ year: null }),
})
