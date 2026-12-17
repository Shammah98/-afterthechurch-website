import { allResources } from "./resource-list";
import { publicPages } from "./metric-pages";

export const catalog: Record<string, string> = {
  ...publicPages,
  ...Object.fromEntries(allResources.map(item => ["/resources/" + item.slug, item.title])),
  "/resources/how-can-love-abound-after-clerical-abuse":
    "How can love abound when the man of God is accused of sexual assault?"
};
