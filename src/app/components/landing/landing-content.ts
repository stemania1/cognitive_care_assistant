import { INSIGHT_REVIEWS, type InsightReview } from "../insight-reviews-data";

export const SIGN_IN_HREF = "/signin";

export const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#innovation", label: "Our Innovation" },
  { href: "#technology", label: "Technology" },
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

export const BRAINNET_HIGHLIGHTS = [
  "Multimodal data integration",
  "Artificial intelligence",
  "Cognitive monitoring",
  "Behavioral observations",
  "Embedded sensing technologies",
  "Digital biomarker research",
  "Future neuroimaging and blood biomarker integration",
] as const;

export const RESEARCH_TOPICS = [
  "Biomedical engineering research",
  "EMG sensor evaluation",
  "Thermal sensor evaluation",
  "Usability and interface design assessment",
  "Healthcare professional feedback",
  "BrainNet research",
  "Future development opportunities",
] as const;

export type ExpertProfile = {
  id: string;
  name: string;
  role: string;
  review?: InsightReview;
  quoteMissing?: boolean;
};

const reviewById = Object.fromEntries(INSIGHT_REVIEWS.map((review) => [review.id, review]));

export const EXPERT_PROFILES: ExpertProfile[] = [
  {
    id: "lodeiro-polinsky",
    name: "Dr. Gabriela C. Lodeiro-Polinsky, PsyD",
    role: "Clinical Psychologist",
    review: reviewById["lodeiro-polinsky"],
  },
  {
    id: "van-passel",
    name: "Dr. Leonie M. Van Passel, MD",
    role: "Neurologist",
    review: reviewById["van-passel"],
  },
  {
    id: "travelute",
    name: "Catherine Travelute, PhD",
    role: "Education and Program Development",
    review: reviewById["travelute"],
  },
  {
    id: "kruse",
    name: "Dr. Robert Kruse",
    role: "Medicine and Biomedical Engineering",
    quoteMissing: true,
  },
];

export const COMMUNITY_REVIEWS = INSIGHT_REVIEWS.filter((review) =>
  ["caregiver-husband", "caregiver-daughter", "physician-cna"].includes(review.id),
);

export const ALL_TESTIMONIALS = INSIGHT_REVIEWS;
