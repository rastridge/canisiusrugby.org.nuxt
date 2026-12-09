import service from '../../services/stats.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
