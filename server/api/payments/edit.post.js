import service from '../../services/payments.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
