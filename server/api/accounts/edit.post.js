import service from '../../services/accounts.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
