import service from '../../services/votes.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
