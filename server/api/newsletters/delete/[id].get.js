import service from '../../../services/newsletters.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
