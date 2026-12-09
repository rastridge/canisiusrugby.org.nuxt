import service from '../../services/content.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
