import type { ImageMetadata } from "astro";
import choosingAPalette from "../assets/experiments/01-choosing-a-palette.webp";
import theHeroSignature from "../assets/experiments/02-the-hero-signature.webp";
import thePrimaryAction from "../assets/experiments/03-the-primary-action.webp";
import theScreenshotThumbnail from "../assets/experiments/04-the-screenshot-thumbnail.webp";
import theContentsBox from "../assets/experiments/05-the-contents-box.webp";
import postsAndTheirProjects from "../assets/experiments/06-posts-and-their-projects.webp";
import currentRoles from "../assets/experiments/07-current-roles.webp";
import theFavicon from "../assets/experiments/08-the-favicon.webp";
import theExperimentList from "../assets/experiments/09-the-experiment-list.webp";

/**
 * The experiment registry.
 *
 * Experiments are .astro pages rather than MDX entries — they render live
 * candidates side by side, which is not something a prose loader can
 * describe. So the metadata lives here, in one typed list that the lab index,
 * the experiment pages and the project detail pages all read. One list rather
 * than three that can disagree.
 *
 * Numbering is global and sequential across every project, which is what
 * makes the lab read as a notebook. It also means an abandoned experiment
 * leaves a permanent visible gap — accepted deliberately.
 */

/**
 * Who an experiment was run for.
 *
 * `href` is absent for the site itself, and that absence is the model, not an
 * omission: /lab *is* the site's project page, so it has no row in /projects
 * and there is nowhere else to point. Everything else links to its write-up.
 */
export interface Project {
  name: string;
  href?: string;
}

export const projects: Record<string, Project> = {
  "reys-lab": { name: "Rey’s Lab" },
  "rookie-trader": {
    name: "Rookie Trader",
    href: "/projects/rookie-trader",
  },
  grounder: { name: "Grounder", href: "/projects/grounder" },
};

export interface Experiment {
  /** Zero-padded, and the prefix of the slug. */
  number: string;
  /** Path segment under /lab/experiments. */
  slug: string;
  title: string;
  /** `settled` freezes the page: it is a record and is never updated. */
  status: "open" | "settled";
  /** ISO date. Opened, or settled — whichever the status says. */
  date: string;
  /** One sentence: the question, then what won. The picture does the rest. */
  summary: string;
  /**
   * What the lab index shows at the start of the row: a close crop of the
   * winner, 480 × 300, because a whole page shrunk to 160px cannot be read.
   * Where the winner alone says nothing, the crop shows the candidates, as
   * 01 does: violet alone looks like any page of this site. An open
   * experiment shows its candidates too, until one wins. Chosen in
   * experiment 09.
   */
  thumbnail: ImageMetadata;
  /**
   * Required, always. An experiment with an implicit owner reads as hanging
   * in space — which is exactly what it looked like when the site's own
   * experiments left this undefined and nothing rendered.
   */
  project: keyof typeof projects;
}

export const experiments: Experiment[] = [
  {
    number: "09",
    slug: "09-the-experiment-list",
    title: "The experiment list",
    status: "settled",
    date: "2026-12-24",
    project: "reys-lab",
    summary:
      "Whether a row in the lab's list gets a picture, and on which side; a picture on the left won.",
    thumbnail: theExperimentList,
  },
  {
    number: "08",
    slug: "08-the-favicon",
    title: "The favicon",
    status: "settled",
    date: "2026-12-23",
    project: "reys-lab",
    summary:
      "How much of the header's flask to keep in a 16px browser tab; only the glass and the liquid stayed, both cyan.",
    thumbnail: theFavicon,
  },
  {
    number: "07",
    slug: "07-current-roles",
    title: "Current roles",
    status: "settled",
    date: "2026-10-31",
    project: "reys-lab",
    summary:
      "How the CV marks a role that has not ended; “Present” won, with a hollow dot for every finished role.",
    thumbnail: currentRoles,
  },
  {
    number: "06",
    slug: "06-posts-and-their-projects",
    title: "Posts and their projects",
    status: "settled",
    date: "2026-10-28",
    project: "reys-lab",
    summary:
      "How a post and its project link to each other; the post names the project in its date line and again at the end, and the project page lists its posts.",
    thumbnail: postsAndTheirProjects,
  },
  {
    number: "05",
    slug: "05-the-contents-box",
    title: "The contents box",
    status: "settled",
    date: "2026-10-27",
    project: "reys-lab",
    summary:
      "Where a long post's contents go; a sticky side column won, folding into a button in the top bar on narrow screens.",
    thumbnail: theContentsBox,
  },
  {
    number: "04",
    slug: "04-the-screenshot-thumbnail",
    title: "The screenshot thumbnail",
    status: "settled",
    date: "2026-09-30",
    project: "rookie-trader",
    summary:
      "How a screenshot sits in a project card without looking cut off; the card's image band changed to the screenshot's shape.",
    thumbnail: theScreenshotThumbnail,
  },
  {
    number: "01",
    slug: "01-choosing-a-palette",
    title: "Choosing a palette",
    status: "settled",
    date: "2026-09-20",
    project: "reys-lab",
    summary:
      "Which palette the site uses; violet won over navy and jungle, judged at full-screen scale.",
    thumbnail: choosingAPalette,
  },
  {
    number: "03",
    slug: "03-the-primary-action",
    title: "The primary action",
    status: "settled",
    date: "2026-09-21",
    project: "reys-lab",
    summary:
      "How the main button stands out from the one beside it; the winner is a rule: only the main button is ever filled.",
    thumbnail: thePrimaryAction,
  },
  {
    number: "02",
    slug: "02-the-hero-signature",
    title: "The hero signature",
    status: "settled",
    date: "2026-09-30",
    project: "reys-lab",
    summary:
      "Whether the name on the home page gets a colour gradient; it does not, and stays near-white.",
    thumbnail: theHeroSignature,
  },
];

export const href = (experiment: Experiment) =>
  `/lab/experiments/${experiment.slug}`;

export const owner = (experiment: Experiment) => projects[experiment.project];

export const bySlug = (slug: string) =>
  experiments.find((experiment) => experiment.slug === slug);

/** Open first — an open experiment is the live one and should read that way. */
export const byStatus = (status: Experiment["status"]) =>
  experiments
    .filter((experiment) => experiment.status === status)
    .sort((a, b) => b.number.localeCompare(a.number));

/** The project↔experiment relation, read from the project's side. */
export const forProject = (project: string) =>
  experiments
    .filter((experiment) => experiment.project === project)
    .sort((a, b) => a.number.localeCompare(b.number));
