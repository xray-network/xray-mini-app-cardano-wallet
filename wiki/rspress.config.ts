import { defineConfig } from "@rspress/core"

export default defineConfig({
  root: "src/pages",
  outDir: "build/mini-apps/xray-cardano-wallet",
  base: "/mini-apps/xray-cardano-wallet/",
  siteOrigin: "https://wiki.xraynetwork.io",
  icon: "/xray-x.svg",
  themeDir: "src/theme",
  title: "Cardano Wallet",
  // The XRAY wordmark in each theme's text color (black on light, white on dark) with its orange ray; the product
  // name follows it inside the logo box (src/theme/NavTitle.tsx), so the logo and the name are one unit.
  logo: { light: "/xray-logo-light.svg", dark: "/xray-logo-dark.svg" },
  logoText: "Cardano Wallet",
  description: "Your Cardano wallet inside XRAY App.",
  // The share image is the brand's card (1200 x 630); the home-screen icon is the orange X on black.
  head: [
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:image", content: "https://wiki.xraynetwork.io/mini-apps/xray-cardano-wallet/og.png" }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:image", content: "https://wiki.xraynetwork.io/mini-apps/xray-cardano-wallet/og.png" }],
    ["link", { rel: "apple-touch-icon", href: "/mini-apps/xray-cardano-wallet/xray-icon-180.png" }],
  ],
  route: { cleanUrls: true },
  themeConfig: {
    fallbackHeadingTitle: false,
    darkMode: "dark",
    enableAppearanceAnimation: false,
    nav: [{
        text: "Back to XRAY/Wiki",
        link: "https://wiki.xraynetwork.io/",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 5-7 7 7 7M5 12h14"/></svg>',
        position: "left"
      }],
    sidebar: {
      "/": [
        {
          text: "Get started",
          collapsible: true,
          collapsed: false,
          items: [
            { text: "Overview", link: "/" },
          ],
        },
      ],
    },
  }
})
