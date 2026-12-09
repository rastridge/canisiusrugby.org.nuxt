// remembers the selected year between visits
export const useContributionsStore = defineStore('contributions', {
	state: () => ({ year: null }),
})
