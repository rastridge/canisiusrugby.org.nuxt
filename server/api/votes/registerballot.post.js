import service from '../../services/votes.service'

export default defineApiHandler(async (event) => service.registerBallot(await readBody(event)))
