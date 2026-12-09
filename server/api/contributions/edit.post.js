import service from '../../services/contributions.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
