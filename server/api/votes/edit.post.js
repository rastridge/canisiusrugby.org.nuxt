import service from '../../services/votes.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
