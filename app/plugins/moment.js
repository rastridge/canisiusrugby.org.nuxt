import moment from 'moment-timezone'

// Replaces @nuxtjs/moment: `$moment` in templates / useNuxtApp().$moment,
// defaulting to the club's timezone.
moment.tz.setDefault('America/New_York')

export default defineNuxtPlugin(() => ({
	provide: { moment },
}))
