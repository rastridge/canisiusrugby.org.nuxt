import service from '../../../services/stats.service'

export default defineApiHandler(async (event) => service.playerGamesPlayed(intParam(event, 'id')))
