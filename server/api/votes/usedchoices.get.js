import service from '../../services/votes.service'

export default defineApiHandler(() => service.getUsedChoices())
