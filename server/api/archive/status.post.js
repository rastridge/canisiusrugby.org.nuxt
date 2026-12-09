import service from '../../services/archive.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
