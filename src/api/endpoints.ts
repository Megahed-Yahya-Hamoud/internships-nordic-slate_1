export const ENDPOINTS = {
  trending: "/trending",
  categories: "/categories",
  frameworks: "/framework",
  internships: {
    list: "/internships",
    detail: (id: string | number) => `/internships/${id}`,
  },
  jobs: {
    list: "/jobs",
    detail: (id: string | number) => `/jobs/${id}`,
  },
  courses: {
    list: "/courses",
    detail: (id: string | number) => `/courses/${id}`,
  },
  bigCourses: {
    list: "/bigCourses",
    detail: (id: string | number) => `/bigCourses/${id}`,
  },
  users: "/users",
} as const;
