import service from '../../services/users.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
