import service from '../../services/supportingaccounts.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
