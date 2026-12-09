import service from '../../services/stats.service'

export default defineApiHandler(async (event) => service.addOne(await readBody(event)))
