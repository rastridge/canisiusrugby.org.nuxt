// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2026-12-01',

	// The site was a client-rendered SPA under Nuxt 2 (ssr: false) and the pages
	// rely on sessionStorage for the admin login. Keep it an SPA; the Nitro
	// server now also serves the API under /api.
	ssr: false,

	devtools: { enabled: true },

	modules: ['@pinia/nuxt', '@bootstrap-vue-next/nuxt', 'nuxt-gtag'],

	css: ['bootstrap/dist/css/bootstrap.min.css', 'bootstrap-icons/font/bootstrap-icons.css'],

	components: [{ path: '~/components', pathPrefix: false }],

	app: {
		head: {
			htmlAttrs: { lang: 'en' },
			meta: [
				{ charset: 'utf-8' },
				{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
				{ name: 'description', content: 'Play rugby for the Canisius College Rugby Club team' },
				{
					name: 'keywords',
					content: 'rugby club, buffalo, new york rugby team, play rugby, rugby',
				},
				{ name: 'author', content: 'The Canisius College Rugby Club' },
				{ property: 'og:image', content: '/_img/?.png' },
				{ property: 'og:site_name', content: 'Canisius Rugby News' },
				{ property: 'og:description', content: 'Click here to get the full story' },
				{ property: 'og:title', content: 'Latest News from the Canisius Rugby Club' },
			],
			link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
		},
	},

	gtag: {
		id: 'G-Z3NSP2KEHY',
	},

	// Server-only settings. Override any of these at runtime with the matching
	// NUXT_* environment variable, e.g. dbHost -> NUXT_DB_HOST. See .env.example.
	runtimeConfig: {
		apiUrl: '',
		siteUrl: '',
		siteDir: '',
		twilioAccountSid: '',
		twilioAuthToken: '',
		twilioNumber: '',
		dbHost: '',
		dbUser: '',
		dbPassword: '',
		dbDatabase: '',
		dbPrefix: '',
		eeUsername: '',
		eeApiKey: '',
		jwtSecret: '',
		dhSmtpHost: '',
		dhSmtpPort: '465',
		dhSmtpSecure: '1',
		dhSmtpUser: '',
		dhSmtpPass: '',
		siteImagePath: '',
		tempDir: '',
		wof: '',
		clubhouse: '',
		sponsors: '',
		newsNewsletters: '',
		siteArchivePath: '',
		siteBasePath: '',
		logDir: '',
		organization: '',
		organizationEmail: '',
		// exposed to the browser (NUXT_PUBLIC_SITE_URL)
		public: {
			siteUrl: 'https://canisiusrugby.org',
		},
	},

	nitro: {
		serverAssets: [{ baseName: 'server', dir: './assets' }],
		routeRules: {
			// match the express API's nocache middleware
			'/api/**': { headers: { 'cache-control': 'no-store' } },
		},
	},

	vite: {
		// absolute /_img/... and /imgs/... URLs are served by the live site, not bundled
		vue: { template: { transformAssetUrls: { includeAbsolute: false } } },
		optimizeDeps: {
			include: ['moment', 'moment-timezone', 'quill', 'libphonenumber-js', 'country-region-data'],
		},
	},
})
