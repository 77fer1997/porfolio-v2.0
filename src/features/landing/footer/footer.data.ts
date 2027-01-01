export type FooterLink = {
  label: string;
  href: string | null;
  icon: "instagram" | "facebook" | "linkedin" | "tiktok";
};

export const footerLinks: readonly FooterLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/kurokiarequipa/", icon: "instagram" },
  { label: "TikTok", href: "https://www.tiktok.com/@kurokiarequipa", icon: "tiktok" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61595935612599", icon: "facebook" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/137254124/", icon: "linkedin" },
];
