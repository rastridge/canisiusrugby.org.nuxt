import service from '../../services/newsletters.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
