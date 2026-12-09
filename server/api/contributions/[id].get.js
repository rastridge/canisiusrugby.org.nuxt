import service from '../../services/contributions.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
