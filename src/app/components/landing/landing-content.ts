import { INSIGHT_REVIEWS, type InsightReview } from "../insight-reviews-data";

export const SIGN_IN_HREF = "/signin";

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#innovation", label: "Our Innovation" },
  { href: "#research", label: "Research" },
  { href: "#impact", label: "Our Impact" },
  { href: "#team", label: "Our Team" },
] as const;

export const WHO_STATS = [
  {
    value: "57 Million",
    label: "People living with dementia worldwide in 2021.",
  },
  {
    value: "139 Million",
    label: "Projected number of people living with dementia worldwide by 2050.",
  },
  {
    value: "$1.3 Trillion",
    label: "Global economic cost of dementia in 2019.",
  },
] as const;

export const SURVEY_STATS = [
  { value: 9.2, suffix: "/10", label: "Overall user satisfaction rating, rounded from 9.17/10." },
  { value: 9.58, suffix: "/10", label: "Ease of dashboard navigation." },
  { value: 92, suffix: "%", label: "Survey respondents who would recommend CCA." },
  {
    value: 100,
    suffix: "%",
    label: "Survey respondents who considered daily medication, nutrition, and hydration reminders useful.",
  },
] as const;

export const RESPONDENT_GROUPS = [
  "Family members and caregivers",
  "Neurologists and neurocognitive specialists",
  "Neuropsychologists and psychologists",
  "Memory care facility staff",
  "Physicians caring for individuals with dementia",
] as const;

export const SENSING_POINTS = [
  "EMG-based muscle activity monitoring",
  "Mobility and exercise tracking",
  "Thermal sensing",
  "Sleep and behavioral observations",
  "Real-time sensor data visualization",
  "Embedded biomedical sensing technologies",
] as const;

export const APP_MODULES = [
  "Daily Checks",
  "Medication & Nutrition",
  "Exercise",
  "Sleep Behaviors",
  "Photo Album",
  "Memory Games",
] as const;

export type ExpertProfile = {
  id: string;
  name: string;
  credentials: string;
  title: string;
  affiliation?: string;
  details: string[];
  quote: string;
  headshotSrc?: string;
};

const reviewById = Object.fromEntries(INSIGHT_REVIEWS.map((review) => [review.id, review]));

export const EXPERT_PROFILES: ExpertProfile[] = [
  {
    id: "lodeiro-polinsky",
    name: "Dr. Gabriela C. Lodeiro-Polinsky, PsyD",
    credentials: "PsyD",
    title: "Clinical Psychologist",
    affiliation: "Clinical Psychology Professional Center LLC",
    details: [
      "Sarasota, Florida",
      "Collaborates with physicians and multidisciplinary medical groups",
      "18+ years of diverse clinical experience",
    ],
    quote: reviewById["lodeiro-polinsky"].quote,
  },
  {
    id: "van-passel",
    name: "Dr. Leonie M. Van Passel, MD",
    credentials: "MD",
    title: "Neurologist",
    affiliation: "Sarasota Memorial Hospital",
    details: [
      "Subspecialties: Epilepsy, Neurophysiology, Sleep Medicine",
      "MD, Utrecht University Faculty of Medicine",
      "20+ years in practice · Neurology",
    ],
    quote: reviewById["van-passel"].quote,
  },
  {
    id: "travelute",
    name: "Catherine Travelute, PhD",
    credentials: "PhD",
    title: "Education and Program Development",
    affiliation: "Mercer University",
    details: [
      "Learning-focused program implementation & management",
      "20+ years in education · Continuous quality improvement",
      "Sarasota, Florida",
    ],
    quote: reviewById["travelute"].quote,
  },
  {
    id: "kruse",
    name: "Dr. Robert Kruse",
    credentials: "Medicine and Biomedical Engineering",
    title: "Medicine and Biomedical Engineering",
    details: [],
    quote:
      "Dementia care is an area where families and caregivers need more support, and where earlier recognition of changes in cognition, behavior, function, and daily routines could make a meaningful difference.",
  },
];

export const COMMUNITY_REVIEWS = INSIGHT_REVIEWS.filter((review) =>
  ["caregiver-husband", "caregiver-daughter", "physician-cna"].includes(review.id),
);

export const ALL_TESTIMONIALS = INSIGHT_REVIEWS;
