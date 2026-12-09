import service from '../../services/newsletters.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
