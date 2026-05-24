export const siteConfig = {
  name: "Magpie EV",
  defaultContact: {
    whatsapp: "+442071234567",
    phone: "+442071234567",
    email: "hello@magpieev.com",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/magpieev",
    instagram: "https://www.instagram.com/magpieev",
    youtube: "https://www.youtube.com/@magpieev",
    facebook: "https://www.facebook.com/magpieev",
    x: "https://x.com/magpieev",
  },
} as const;

export type SocialPlatform = keyof typeof siteConfig.social;
