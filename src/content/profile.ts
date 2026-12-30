const linkedinUrl = "https://www.linkedin.com/in/cristian-guaman";

export const profile = {
  name: "Cristian Guamán",
  firstName: "Cristian",
  lastName: "Guamán",
  /** Short mark shown in the header. */
  mark: "cg",
  repositoryUrl: "https://github.com/cristianeto/cristianguaman-web",
  linkedinUrl,
  /** Public on purpose: the contact section shows it and the form delivers to it. */
  email: "cristian.guaman@icloud.com",
  socialLinks: [
    { label: "GitHub", url: "https://github.com/cristianeto" },
    { label: "LinkedIn", url: linkedinUrl },
  ],
} as const;
