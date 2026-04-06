export type PortfolioCopy = {
  brand: {
    name: string;
    role: string;
  };
  nav: {
    about: string;
    projects: string;
    strengths: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryAction: string;
    secondaryAction: string;
  };
  stats: ReadonlyArray<{
    value: string;
    label: string;
  }>;
  about: {
    title: string;
    lead: string;
    description: string;
  };
  strengths: {
    title: string;
    items: ReadonlyArray<string>;
  };
  projects: {
    title: string;
    description: string;
    items: ReadonlyArray<{
      name: string;
      summary: string;
      href: string;
      type: string;
    }>;
  };
  recognition: {
    title: string;
    description: string;
    items: ReadonlyArray<string>;
  };
  contact: {
    title: string;
    description: string;
    emailLabel: string;
    linkedinLabel: string;
    githubLabel: string;
  };
};
