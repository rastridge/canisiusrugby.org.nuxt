import service from '../../../services/news.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
