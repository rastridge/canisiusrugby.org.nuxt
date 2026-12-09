import service from '../../services/supportingaccounts.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
