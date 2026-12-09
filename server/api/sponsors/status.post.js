import service from '../../services/sponsors.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
