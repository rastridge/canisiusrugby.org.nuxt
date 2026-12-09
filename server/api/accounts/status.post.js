import service from '../../services/accounts.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
