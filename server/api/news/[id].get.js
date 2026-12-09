import service from '../../services/news.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
