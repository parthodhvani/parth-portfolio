import type { SocialLink } from "./types";

export const socialLinks = {
  github: {
    label: "GitHub",
    href: "https://github.com/parth0180",
    enabled: true,
  },
  linkedin: {
    label: "LinkedIn",
    href: "",
    enabled: false,
  },
} satisfies Record<string, SocialLink>;

export const enabledSocialLinks = Object.values(socialLinks).filter(
  (link) => link.enabled && link.href,
);
