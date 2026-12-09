import service from '../../services/users.service'

export default defineApiHandler(async (event) => service.resetRequest(await readBody(event)))
