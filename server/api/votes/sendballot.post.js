import service from '../../services/votes.service'

export default defineApiHandler(async (event) => service.sendBallot(await readBody(event)))
