import service from '../../../services/votes.service'

export default defineApiHandler(async (event) => service.getAllChoices(intParam(event, 'id')))
