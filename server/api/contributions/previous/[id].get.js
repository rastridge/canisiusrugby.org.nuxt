import service from '../../../services/contributions.service'

export default defineApiHandler(async (event) => service.getPrevious(intParam(event, 'id')))
