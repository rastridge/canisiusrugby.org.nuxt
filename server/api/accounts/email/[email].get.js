import service from '../../../services/accounts.service'

export default defineApiHandler(async (event) => service.lookupByEmail(decodeURIComponent(getRouterParam(event, 'email'))))
