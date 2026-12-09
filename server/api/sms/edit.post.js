import service from '../../services/sms.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
