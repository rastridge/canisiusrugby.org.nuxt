import service from '../../services/accounts.service'

export default defineApiHandler(() => service.getNewsLetterRecipientTypes())
