import service from '../../../services/stats.service'

export default defineApiHandler(async (event) => service.getAdjacent(decodeURIComponent(getRouterParam(event, 'direction'))))
