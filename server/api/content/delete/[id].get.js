import service from '../../../services/content.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
