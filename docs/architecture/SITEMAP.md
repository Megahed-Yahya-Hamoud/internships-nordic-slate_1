# Application Sitemap — Nordic Slate

| Route | Component | Access | Layout | Connected Routes |
| --- | --- | --- | --- | --- |
| `/` | `HomePage` | Public | `Layout` | `/internships`, `/internships/:id`, `/jobs`, `/jobs/:id`, `/courses`, `/courses/:id`, `/big-courses`, `/big-courses/:id`, `/register`, `/login` |
| `/internships` | `InternshipsPage` | Public | `Layout` | `/internships/:id` |
| `/internships/:id` | `InternshipDetailPage` | Public (Apply checks auth) | `Layout` | `/internships`, `/register` |
| `/jobs` | `JobsPage` | Public | `Layout` | `/jobs/:id` |
| `/jobs/:id` | `JobDetailPage` | Public (Apply checks auth) | `Layout` | `/jobs`, `/register` |
| `/courses` | `CoursesPage` | Public | `Layout` | `/courses/:id`, `/big-courses/:id` |
| `/courses/:id` | `CourseDetailPage` | Public | `Layout` | `/courses`, `/login` |
| `/big-courses` | `BigCoursesPage` | Public | `Layout` | `/big-courses/:id` |
| `/big-courses/:id` | `BigCourseDetailPage` | Public (Apply checks auth) | `Layout` | `/big-courses`, `/register` |
| `/login` | `LoginPage` | Guest-Only (`GuestOnlyRoute`) | `Layout` | `/`, `/register` |
| `/register` | `RegisterPage` | Guest-Only (`GuestOnlyRoute`) | `Layout` | `/login` |
| `/404` & `*` | `NotFoundPage` | Public Fallback | `Layout` | `/` |

```mermaid
flowchart TD
    Home["/ (HomePage)"] --> Interns["/internships"]
    Home --> Jobs["/jobs"]
    Home --> Courses["/courses"]
    Home --> BigCourses["/big-courses"]
    Interns --> InternDetail["/internships/:id"]
    Jobs --> JobDetail["/jobs/:id"]
    Courses --> CourseDetail["/courses/:id"]
    BigCourses --> BigDetail["/big-courses/:id"]
    InternDetail -.-> Register["/register (GuestOnly)"]
    JobDetail -.-> Register
    BigDetail -.-> Register
    CourseDetail --> Login["/login (GuestOnly)"]
    Login <--> Register
    NotFound["/404"] --> Home
```
