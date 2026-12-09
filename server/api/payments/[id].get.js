import service from '../../services/payments.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
