export type ProjectTroubleshooting = {
  readonly title: string;
  readonly problem: string;
  readonly solution: string;
  readonly result: string;
};

export type Project = {
  readonly slug: string;
  readonly featured?: boolean;
  readonly title: string;
  readonly englishTitle: string;
  readonly summary: string;
  readonly description: string;
  readonly year: string;
  readonly openSource?: {
    readonly license: string;
    readonly githubUrl: string;
  };
  readonly links?: readonly { readonly label: string; readonly href: string }[];
  readonly status: string;
  readonly technologies: readonly string[];
  readonly image: string | null;
  readonly imageAlt: string;
  readonly imageUnoptimized?: boolean;
  readonly imageAspectRatio?: number;
  readonly caseStudy?: "2048-reverse-engineering" | "hq-branch-vpn";
  readonly contributions: readonly string[];
  readonly troubleshooting: readonly ProjectTroubleshooting[];
};

export type ProjectTranslation = Pick<
  Project,
  | "title"
  | "englishTitle"
  | "summary"
  | "description"
  | "year"
  | "status"
  | "imageAlt"
  | "contributions"
  | "troubleshooting"
> &
  Partial<Pick<Project, "image">>;
