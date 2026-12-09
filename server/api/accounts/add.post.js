import service from '../../services/accounts.service'

export default defineApiHandler(async (event) => service.addOne(await readBody(event)))
