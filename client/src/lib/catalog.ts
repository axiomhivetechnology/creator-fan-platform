export type CreatorPreview = {
  handle: string;
  displayName: string;
  initials: string;
  category: string;
  tagline: string;
  accent: string;
  imageUrl?: string;
  instagramHandle?: string;
  membershipPrice: string;
  status: "Preview" | "New profile" | "Upcoming preview";
  nextEvent: string;
};

export const creators: CreatorPreview[] = [
  {
    handle: "kaden-mccullen",
    displayName: "Kaden McCullen",
    initials: "KM",
    category: "Featured creator",
    tagline: "Preview of a creator space for live events, paid posts, gifts, and member access.",
    accent: "from-fuchsia-500 via-rose-400 to-indigo-500",
    imageUrl: "/manus-storage/kaden-mccullen_560fb805.jpeg",
    instagramHandle: "@itskadenbro",
    membershipPrice: "$9 / month",
    status: "Preview",
    nextEvent: "Open studio session",
  },
  {
    handle: "openframe",
    displayName: "Open Frame",
    initials: "OF",
    category: "Visual diary",
    tagline: "Process-led photography, field notes, and limited collections.",
    accent: "from-sky-400 via-cyan-300 to-emerald-200",
    membershipPrice: "$12 / month",
    status: "New profile",
    nextEvent: "Field notes: Vol. 04",
  },
  {
    handle: "papertrail",
    displayName: "Paper Trail",
    initials: "PT",
    category: "Writing & ideas",
    tagline: "Preview of letters, drafts, and creative experiments.",
    accent: "from-amber-300 via-orange-300 to-rose-300",
    membershipPrice: "$7 / month",
    status: "Upcoming preview",
    nextEvent: "Members’ reading room",
  },
  {
    handle: "nightgarden",
    displayName: "Night Garden",
    initials: "NG",
    category: "Wellness & movement",
    tagline: "Night rituals, movement studies, and members-only check-ins.",
    accent: "from-violet-500 via-indigo-400 to-sky-300",
    membershipPrice: "$11 / month",
    status: "New profile",
    nextEvent: "Sunday reset",
  },
];

export const categories = ["All creators", "Music & culture", "Visual diary", "Writing & ideas", "Wellness & movement"];
