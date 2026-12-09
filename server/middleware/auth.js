import jwt from "jsonwebtoken";

// Port of the express-jwt `unless` list from the original API.
// Everything under /api requires a valid "Authorization: Bearer <token>"
// header EXCEPT the routes matched here (paths are relative to /api).
const PUBLIC_ROUTES = [
	// accounts
	/^\/accounts$/,
	/^\/accounts\/(addbyregister|add|public|officers|recent|wof|editbymember)$/,
	/^\/accounts\/type\/\d+$/,
	/^\/accounts\/\d+$/,
	// archive
	/^\/archive$/,
	/^\/archive\/\d+$/,
	// clubhouse
	/^\/clubhouse$/,
	/^\/clubhouse\/\d+$/,
	// content
	/^\/content$/,
	/^\/content\/menu$/,
	/^\/content\/\d+$/,
	// contributions
	/^\/contributions$/,
	/^\/contributions\/(current|top)$/,
	/^\/contributions\/(total|previous|year)\/\d+$/,
	/^\/contributions\/\d+$/,
	// newsletters
	/^\/newsletters$/,
	/^\/newsletters\/track$/,
	/^\/newsletters\/\d+$/,
	// news
	/^\/news$/,
	/^\/news\/current$/,
	/^\/news\/\d+$/,
	// payments
	/^\/payments$/,
	/^\/payments\/current$/,
	/^\/payments\/\d+$/,
	// sms (MessageStatus is the Twilio status callback)
	/^\/sms$/,
	/^\/sms\/MessageStatus$/,
	/^\/sms\/\d+$/,
	// sponsors
	/^\/sponsors$/,
	/^\/sponsors\/current$/,
	/^\/sponsors\/\d+$/,
	// stats
	/^\/stats$/,
	/^\/stats\/(gametypes|teamstats|teamstatstotal)$/,
	/^\/stats\/(playergames|year|players|playerstats)\/\d+$/,
	/^\/stats\/previous\/[-,0-9]+$/,
	/^\/stats\/adjacent\/[a-z]+$/,
	/^\/stats\/\d+$/,
	// supporting accounts
	/^\/supportingaccounts$/,
	/^\/supportingaccounts\/current$/,
	/^\/supportingaccounts\/\d+$/,
	// users
	/^\/users\/(authenticate|resetrequest|resetpassword)$/,
	// videos
	/^\/videos$/,
	/^\/videos\/\d+$/,
	// votes
	/^\/votes$/,
	/^\/votes\/(sendballot|registerballot|usedchoices)$/,
	/^\/votes\/questions\/[^/]+$/,
	/^\/votes\/allchoices\/\d+$/,
	/^\/votes\/\d+$/,
];

export default defineEventHandler((event) => {
	const pathname = getRequestURL(event).pathname.replace(/\/+/g, "/");
	if (!pathname.startsWith("/api/")) return;

	const route = pathname.slice(4).replace(/\/$/, "") || "/";
	if (PUBLIC_ROUTES.some((re) => re.test(route))) return;

	const header = getRequestHeader(event, "authorization") || "";
	const token = header.startsWith("Bearer ") ? header.slice(7) : null;
	if (!token) {
		throw createError({
			statusCode: 401,
			message: "Your session has expired. Log in again",
		});
	}
	try {
		event.context.user = jwt.verify(token, useRuntimeConfig().JWT_SECRET);
	} catch {
		throw createError({
			statusCode: 401,
			message: "Your session has expired. Log in again",
		});
	}
});
