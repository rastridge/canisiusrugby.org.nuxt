// Maps Nuxt runtimeConfig (set via NUXT_* environment variables) onto the
// UPPER_CASE names the services were originally written against.
// See .env.example for the full list of variables.
export function useConfig() {
	const c = useRuntimeConfig()
	return {
		API_URL: c.apiUrl,
		SITE_URL: c.siteUrl,
		SITE_DIR: c.siteDir,
		// twilio
		TWILIO_ACCOUNT_SID: c.twilioAccountSid,
		TWILIO_AUTH_TOKEN: c.twilioAuthToken,
		TWILIO_NUMBER: c.twilioNumber,
		// mysql
		DB_HOST: c.dbHost,
		DB_USER: c.dbUser,
		DB_PASSWORD: c.dbPassword,
		DB_DATABASE: c.dbDatabase,
		DB_PREFIX: c.dbPrefix,
		// elastic email
		EE_USERNAME: c.eeUsername,
		EE_API_KEY: c.eeApiKey,
		// jwt
		JWT_SECRET: c.jwtSecret,
		// dreamhost smtp
		DH_SMTP_HOST: c.dhSmtpHost,
		DH_SMTP_PORT: parseInt(c.dhSmtpPort),
		DH_SMTP_SECURE: Boolean(parseInt(c.dhSmtpSecure)),
		DH_SMTP_USER: c.dhSmtpUser,
		DH_SMTP_PASS: c.dhSmtpPass,
		// file locations
		SITE_IMAGE_PATH: c.siteImagePath,
		TEMP_DIR: c.tempDir,
		WOF: c.wof,
		CLUBHOUSE: c.clubhouse,
		SPONSORS: c.sponsors,
		NEWS_NEWSLETTERS: c.newsNewsletters,
		SITE_ARCHIVE_PATH: c.siteArchivePath,
		SITE_BASE_PATH: c.siteBasePath,
		LOG_DIR: c.logDir,
		ORGANIZATION: c.organization,
		ORGANIZATION_EMAIL: c.organizationEmail,
	}
}
