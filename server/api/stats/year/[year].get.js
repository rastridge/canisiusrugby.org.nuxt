import service from '../../../services/stats.service'

export default defineApiHandler(async (event) => service.getYear(intParam(event, 'year')))
