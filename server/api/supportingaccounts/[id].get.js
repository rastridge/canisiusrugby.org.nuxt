import service from '../../services/supportingaccounts.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
