import path from "node:path";

// sponsor ads
export default defineApiHandler(async (event) => {
	const { SITE_URL, SPONSORS } = useRuntimeConfig();
	const name = await saveResizedImage(event, {
		dir: SPONSORS,
		size: "750x125",
		transform: (img) => img.resize(750, 125).jpeg({ quality: 90 }),
	});
	// same expression as the express API (yields a root-relative path when SPONSORS starts with '/')
	return { imageUrl: path.resolve(SITE_URL, SPONSORS, name) };
});
