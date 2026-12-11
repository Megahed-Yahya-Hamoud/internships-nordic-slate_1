# Component Relationship Map — Nordic Slate

```mermaid
flowchart TB
    App["App (ThemeProvider > AuthProvider > ToastProvider > BrowserRouter)"]
    App --> Layout["Layout"]
    Layout --> Header["Header (Theme Toggle + Auth + Mobile Drawer)"]
    Header --> Cmd["CommandSearchModal (⌘K Live Search)"]
    Layout --> Main["Suspense Route Pages"]
    Layout --> Footer["Footer"]

    Main --> HomePage --> OppCards["OpportunityCards"]
    HomePage --> Marquee["CompaniesMarquee"]
    HomePage --> SF1["StateFeedback"]

    Main --> InternshipsPage --> OppFilter["OpportunityFilter (280px Left Rail)"]
    InternshipsPage --> OppCards
    InternshipsPage --> SF2["StateFeedback"]

    Main --> JobsPage --> OppFilter
    JobsPage --> OppCards

    Main --> InternshipDetailPage --> SF3["StateFeedback"]
    Main --> JobDetailPage --> SF4["StateFeedback"]
    Main --> CoursesPage --> OppCards
    CoursesPage --> Marquee
    Main --> CourseDetailPage --> SF5["StateFeedback"]
    Main --> BigCoursesPage --> OppCards
    Main --> BigCourseDetailPage --> Marquee
```
