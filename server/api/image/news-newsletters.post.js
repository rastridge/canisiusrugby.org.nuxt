// images embedded in news stories and newsletters
export default defineApiHandler(async (event) => {
	const { SITE_URL, NEWS_NEWSLETTERS } = useRuntimeConfig();
	const name = await saveResizedImage(event, {
		dir: NEWS_NEWSLETTERS,
		size: "640",
		transform: (img) => img.resize(640).jpeg({ quality: 90 }),
	});
	// must be full SITE_URL when embedded in email
	return { imageUrl: `${SITE_URL}${NEWS_NEWSLETTERS}/${name}` };
});
