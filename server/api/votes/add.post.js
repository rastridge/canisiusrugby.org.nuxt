import service from '../../services/votes.service'

export default defineApiHandler(async (event) => service.addOne(await readBody(event)))
