import service from '../../services/payments.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
