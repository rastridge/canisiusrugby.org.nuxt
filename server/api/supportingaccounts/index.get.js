import service from '../../services/supportingaccounts.service'

export default defineApiHandler(() => service.getAll())
