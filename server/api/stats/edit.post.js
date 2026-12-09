import service from '../../services/stats.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
