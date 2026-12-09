import service from '../../services/sponsors.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
