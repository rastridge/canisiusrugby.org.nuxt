import service from '../../services/sponsors.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
