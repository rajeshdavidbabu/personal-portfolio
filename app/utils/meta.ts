const site = "https://www.rajeshdavidbabu.com";

export const pageMeta = (title: string, description: string, path: string) => [
  { title },
  { name: "description", content: description },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:url", content: site + path },
  { property: "og:image", content: `${site}/og.jpg` },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:image", content: `${site}/og.jpg` },
];
