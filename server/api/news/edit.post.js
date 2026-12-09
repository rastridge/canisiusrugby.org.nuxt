import service from '../../services/news.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
