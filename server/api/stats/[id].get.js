import service from '../../services/stats.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
