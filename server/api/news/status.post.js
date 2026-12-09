import service from '../../services/news.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
