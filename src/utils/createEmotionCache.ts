import rtlPlugin from "stylis-plugin-rtl";
import createCache from "@emotion/cache";

export default function createEmotionCache(rtl: boolean) {
  return createCache({
    key: rtl ? "mui-rtl" : "mui",
    stylisPlugins: rtl ? [rtlPlugin] : [],
  });
}
