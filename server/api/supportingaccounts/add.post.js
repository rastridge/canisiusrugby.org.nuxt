import service from '../../services/supportingaccounts.service'

export default defineApiHandler(async (event) => service.addOne(await readBody(event)))
