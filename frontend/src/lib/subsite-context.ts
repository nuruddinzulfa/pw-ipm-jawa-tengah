import { headers } from "next/headers";

export interface SubsiteLinkContext {
  isSubdomain: boolean;
  basePath: string;
  mainSiteHref: string;
}

export async function getSubsiteLinkContext(slug: string): Promise<SubsiteLinkContext> {
  const h = await headers();
  const mode = h.get("x-site-mode");
  const host = h.get("host") || "";
  const isSubdomain = mode === "subdomain";

  if (!isSubdomain) {
    return {
      isSubdomain: false,
      basePath: `/bidang/${slug}`,
      mainSiteHref: "/",
    };
  }

  const rootHost = host.replace(new RegExp(`^${slug}\\.`, "i"), "");
  const proto = rootHost.startsWith("localhost") ? "http" : "https";

  return {
    isSubdomain: true,
    basePath: "",
    mainSiteHref: `${proto}://${rootHost}/`,
  };
}
