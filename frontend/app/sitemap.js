import { menuList } from "@/helpers/variebles";
import { siteUrl } from "@/helpers/seo";

export default function sitemap() {
  return menuList.map(({ url }) => ({ url: `${siteUrl}${url}` }));
}
