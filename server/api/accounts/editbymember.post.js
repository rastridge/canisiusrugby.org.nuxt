import service from '../../services/accounts.service'

export default defineApiHandler(async (event) => service.editByMember(await readBody(event)))
