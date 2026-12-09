import service from '../../services/users.service'

export default defineApiHandler(() => service.getApps())
