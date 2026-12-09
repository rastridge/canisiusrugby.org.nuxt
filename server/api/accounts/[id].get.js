import service from '../../services/accounts.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
