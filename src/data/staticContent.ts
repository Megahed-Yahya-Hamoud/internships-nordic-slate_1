// Brand logos served as SVG by Simple Icons (https://simpleicons.org)
const icon = (slug: string) => `https://cdn.simpleicons.org/${slug}`;

export const PARTNER_COMPANIES = [
  { name: "Amazon", logo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-Logo.png" },
  { name: "Sony", logo: "https://1000logos.net/wp-content/uploads/2021/05/Sony-logo.png" },
  { name: "Paytm", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Paytm_Logo_%28standalone%29.svg/2560px-Paytm_Logo_%28standalone%29.svg.png" },
  { name: "Unilever", logo: "https://upload.wikimedia.org/wikipedia/sco/thumb/e/e4/Unilever.svg/1859px-Unilever.svg.png" },
  { name: "Xiaomi", logo: "https://1000logos.net/wp-content/uploads/2021/08/Xiaomi-logo.png" },
  { name: "HCL", logo: "https://1000logos.net/wp-content/uploads/2023/03/HCL-Logo-1976.png" },
  { name: "Airtel", logo: "https://1000logos.net/wp-content/uploads/2023/06/Airtel-logo.png" },
  { name: "Reliance Jio", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Reliance_Jio_Logo_%28October_2015%29.svg/2048px-Reliance_Jio_Logo_%28October_2015%29.svg.png" },
  { name: "Google", logo: icon("google") },
  { name: "Meta", logo: icon("meta") },
  { name: "Netflix", logo: icon("netflix") },
  { name: "Spotify", logo: icon("spotify") },
  { name: "Adobe", logo: icon("adobe") },
  { name: "Intel", logo: icon("intel") },
  { name: "IBM", logo: icon("ibm") },
  { name: "Oracle", logo: icon("oracle") },
  { name: "PayPal", logo: icon("paypal") },
  { name: "Uber", logo: icon("uber") },
  { name: "Airbnb", logo: icon("airbnb") },
  { name: "NVIDIA", logo: icon("nvidia") },
  { name: "Cisco", logo: icon("cisco") },
  { name: "Samsung", logo: icon("samsung") },
  { name: "Salesforce", logo: icon("salesforce") },
  { name: "Shopify", logo: icon("shopify") },
  { name: "Stripe", logo: icon("stripe") },
  { name: "Slack", logo: icon("slack") },
];

export const PLATFORM_STATS = [
  { label: "Companies Hiring", value: "300K+" },
  { label: "New Openings Daily", value: "10K+" },
  { label: "Active Students", value: "21M+" },
  { label: "Certified Learners", value: "600K+" },
];

export const STUDENT_REVIEWS = [
  {
    id: 1,
    name: "Max Walker",
    avatar: "https://trainings.internshala.com/cached_uploads/python/signup_page_media/feedback_givers_images/umang_gupta.png",
    timeAgo: "10 minutes ago",
    rating: 4.5,
    quote: "Well-structured modules and practical assignments helped me build confidence and complete real-world projects step by step.",
  },
  {
    id: 2,
    name: "Jon Hart",
    avatar: "https://trainings.internshala.com/cached_uploads/python/signup_page_media/feedback_givers_images/udrasht.png",
    timeAgo: "18 minutes ago",
    rating: 4.0,
    quote: "Clear video explanations and responsive mentor Q&A made difficult concepts easy to grasp even without prior experience.",
  },
  {
    id: 3,
    name: "Jacob Warnhalter",
    avatar: "https://trainings.internshala.com/cached_uploads/python/signup_page_media/feedback_givers_images/akhilesh.png",
    timeAgo: "25 minutes ago",
    rating: 4.5,
    quote: "The final project gave me a strong portfolio piece that I discussed directly during my first technical internship interview.",
  },
  {
    id: 4,
    name: "Rose Arnold",
    avatar: "https://trainings.internshala.com/cached_uploads/python/signup_page_media/feedback_givers_images/yavnika.png",
    timeAgo: "35 minutes ago",
    rating: 4.5,
    quote: "Placement prep guidance and resume tips were actionable and helped me apply to curated internships with confidence.",
  },
];

export const BIG_COURSE_FAQS = [
  {
    id: "eligibility",
    question: "Who is eligible to apply for the Placement Guarantee course?",
    answer: "Pre-final and final year students, recent graduates, and early-career professionals looking to build a verified career track in software, data, or product.",
  },
  {
    id: "college",
    question: "I am in the early years of college and will not graduate within 12 months. Can I still apply?",
    answer: "Yes. If you are ready to commit the weekly study hours, you can complete the curriculum and apply to flexible short-term or remote internships.",
  },
  {
    id: "experience",
    question: "I have 3+ years of experience in a different field. Can I transition?",
    answer: "Yes. Placement opportunities include curated internships and entry-level roles tailored to your newly built portfolio projects.",
  },
  {
    id: "evaluation",
    question: "How is my application evaluated?",
    answer: "Applications are reviewed based on your motivation, communication clarity, and readiness to complete hands-on assignments.",
  },
  {
    id: "reapply",
    question: "If my application is rejected, can I re-apply?",
    answer: "Yes. You can review feedback from our admissions team and submit an updated application for the next cohort.",
  },
];