// remembers the selected game type / season between visits
export const useStatsStore = defineStore('stats', {
	state: () => ({ gametype: null, season: null }),
})
