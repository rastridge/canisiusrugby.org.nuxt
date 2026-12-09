import service from '../../../services/stats.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
