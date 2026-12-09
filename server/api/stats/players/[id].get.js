import service from '../../../services/stats.service'

export default defineApiHandler(async (event) => service.getPlayers(intParam(event, 'id')))
