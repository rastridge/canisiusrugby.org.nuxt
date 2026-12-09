import path from "node:path";

export default defineApiHandler(async (event) => {
	const { SITE_URL, WOF } = useRuntimeConfig();
	const name = await saveResizedImage(event, {
		dir: WOF,
		size: "72",
		transform: (img) => img.resize(72),
	});
	// same expression as the express API (yields a root-relative path when WOF starts with '/')
	return { imageUrl: path.resolve(SITE_URL, WOF, name) };
});
