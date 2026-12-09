import service from '../../../services/archive.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
