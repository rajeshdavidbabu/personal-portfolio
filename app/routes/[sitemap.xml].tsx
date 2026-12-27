export const loader = () => {
  // handle "GET" request
  // separating xml content from Response to keep clean code.
  const content = `
		<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>https://www.rajeshdavidbabu.com/</loc><lastmod>2026-12-27</lastmod><priority>1.0</priority></url>
<url><loc>https://www.rajeshdavidbabu.com/resources</loc><lastmod>2026-12-27</lastmod><priority>0.9</priority></url>
<url><loc>https://www.rajeshdavidbabu.com/about</loc><lastmod>2026-12-27</lastmod><priority>0.8</priority></url>
</urlset>
    `;
  // Return the response with the content, a status 200 message, and the appropriate headers for an XML page
  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
      "xml-version": "1.0",
      encoding: "UTF-8",
    },
  });
};
