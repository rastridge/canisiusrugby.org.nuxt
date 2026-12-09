import service from '../../../services/sponsors.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
