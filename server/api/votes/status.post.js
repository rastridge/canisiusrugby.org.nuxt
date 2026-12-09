import service from '../../services/votes.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
