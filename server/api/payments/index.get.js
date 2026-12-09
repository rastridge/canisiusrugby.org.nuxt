import service from '../../services/payments.service'

export default defineApiHandler(() => service.getAll())
