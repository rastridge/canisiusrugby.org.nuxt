import service from '../../services/archive.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
