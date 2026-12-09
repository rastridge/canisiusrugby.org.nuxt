import service from '../../../services/stats.service'

export default defineApiHandler(async (event) => service.getPrevious(decodeURIComponent(getRouterParam(event, 'date'))))
