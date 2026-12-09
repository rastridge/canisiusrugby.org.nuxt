import service from '../../../services/supportingaccounts.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
