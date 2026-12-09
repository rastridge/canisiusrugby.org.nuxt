import service from '../../../services/votes.service'

export default defineApiHandler(async (event) => service.getQuestions(decodeURIComponent(getRouterParam(event, 'account_email'))))
