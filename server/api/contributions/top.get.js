import service from '../../services/contributions.service'

export default defineApiHandler(() => service.getTopContributors())
