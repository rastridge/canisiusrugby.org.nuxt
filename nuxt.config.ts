// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2026-12-01",

	// The site was a client-rendered SPA under Nuxt 2 (ssr: false) and the pages
	// rely on sessionStorage for the admin login. Keep it an SPA; the Nitro
	// server now also serves the API under /api.
	ssr: false,

	devtools: { enabled: true },

	modules: ["@pinia/nuxt", "@bootstrap-vue-next/nuxt", "nuxt-gtag"],

	css: [
		"bootstrap/dist/css/bootstrap.min.css",
		"bootstrap-icons/font/bootstrap-icons.css",
	],

	components: [{ path: "~/components", pathPrefix: false }],

	app: {
		head: {
			htmlAttrs: { lang: "en" },
			meta: [
				{ charset: "utf-8" },
				{ name: "viewport", content: "width=device-width, initial-scale=1" },
				{
					name: "description",
					content: "Play rugby for the Canisius College Rugby Club team",
				},
				{
					name: "keywords",
					content:
						"rugby club, buffalo, new york rugby team, play rugby, rugby",
				},
				{ name: "author", content: "The Canisius College Rugby Club" },
				{ property: "og:image", content: "/_img/?.png" },
				{ property: "og:site_name", content: "Canisius Rugby News" },
				{
					property: "og:description",
					content: "Click here to get the full story",
				},
				{
					property: "og:title",
					content: "Latest News from the Canisius Rugby Club",
				},
			],
			link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
		},
	},

	gtag: {
		id: "G-Z3NSP2KEHY",
	},

	// Server-only settings. Override any of these at runtime with the matching
	// NUXT_* environment variable, e.g. dbHost -> NUXT_DB_HOST. See .env.example.
	runtimeConfig: {
		// site
		NUXT_SITE_URL: "",
		NUXT_API_URL: "",
		NUXT_SITE_DIR: "",
		// twilio
		NUXT_TWILIO_ACCOUNT_SID: "",
		NUXT_TWILIO_AUTH_TOKEN: "",
		NUXT_TWILIO_NUMBER: "",

		// mysql
		NUXT_DB_HOST: "",
		NUXT_DB_USER: "",
		NUXT_DB_PASSWORD: "",
		NUXT_DB_DATABASE: "",
		NUXT_DB_PREFIX: "",

		// elastic email
		NUXT_EE_USERNAME: "",
		NUXT_EE_API_KEY: "",

		// jwt (use the same secret as the old API so existing logins stay valid)
		NUXT_JWT_SECRET: "",

		// dreamhost smtp
		NUXT_DH_SMTP_HOST: "",
		NUXT_DH_SMTP_PORT: "",
		NUXT_DH_SMTP_SECURE: "",
		NUXT_DH_SMTP_USER: "",
		NUXT_DH_SMTP_PASS: "",

		// apiUrl: '',
		// siteUrl: '',
		// siteDir: '',
		// twilioAccountSid: '',
		// twilioAuthToken: '',
		// twilioNumber: '',
		// dbHost: '',
		// dbUser: '',
		// dbPassword: '',
		// dbDatabase: '',
		// dbPrefix: '',
		// eeUsername: '',
		// eeApiKey: '',
		// jwtSecret: '',
		// dhSmtpHost: '',
		// dhSmtpPort: '465',
		// dhSmtpSecure: '1',
		// dhSmtpUser: '',
		// dhSmtpPass: '',
		// siteImagePath: '',
		// tempDir: '',
		// wof: '',
		// clubhouse: '',
		// sponsors: '',
		// newsNewsletters: '',
		// siteArchivePath: '',
		// siteBasePath: '',
		// logDir: '',
		// organization: '',
		// organizationEmail: '',
		// exposed to the browser (NUXT_PUBLIC_SITE_URL)
		public: {
			siteUrl: "https://canisiusrugby.org",
		},
	},

	nitro: {
		serverAssets: [{ baseName: "server", dir: "./assets" }],
		routeRules: {
			// match the express API's nocache middleware
			"/api/**": { headers: { "cache-control": "no-store" } },
		},
	},

	vite: {
		// absolute /_img/... and /imgs/... URLs are served by the live site, not bundled
		vue: { template: { transformAssetUrls: { includeAbsolute: false } } },
		optimizeDeps: {
			include: [
				"moment",
				"moment-timezone",
				"quill",
				"libphonenumber-js",
				"country-region-data",
			],
		},
	},
});
