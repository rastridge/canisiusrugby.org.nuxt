import service from '../../services/sms.service'

export default defineApiHandler(() => service.getMemberTypes())
