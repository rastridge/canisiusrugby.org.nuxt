import service from '../../services/contributions.service'

export default defineApiHandler(async (event) => service.addOne(await readBody(event)))
