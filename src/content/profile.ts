const linkedinUrl = "https://www.linkedin.com/in/cristian-guaman";

export const profile = {
  name: "Cristian Guamán",
  firstName: "Cristian",
  lastName: "Guamán",
  /** Short mark shown in the header. */
  mark: "cg",
  repositoryUrl: "https://github.com/cristianeto/cristianguaman-web",
  linkedinUrl,
  socialLinks: [
    { label: "GitHub", url: "https://github.com/cristianeto" },
    { label: "LinkedIn", url: linkedinUrl },
  ],
} as const;
