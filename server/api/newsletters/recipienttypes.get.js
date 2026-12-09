import service from '../../services/newsletters.service'

export default defineApiHandler(() => service.getRecipientTypes())
