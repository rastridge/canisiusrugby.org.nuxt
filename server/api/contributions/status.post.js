import service from '../../services/contributions.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
