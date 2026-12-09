import service from '../../services/payments.service'

export default defineApiHandler(async (event) => service.addOne(await readBody(event)))
