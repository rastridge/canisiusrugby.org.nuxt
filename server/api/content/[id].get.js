import service from '../../services/content.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
