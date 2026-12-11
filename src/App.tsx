import React, { Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Layout from "@/components/Layout";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { ToastProvider } from "@/context/ToastContext";

const HomePage = React.lazy(() => import("@/pages/HomePage"));
const InternshipsPage = React.lazy(() => import("@/pages/InternshipsPage"));
const InternshipDetailPage = React.lazy(() => import("@/pages/InternshipDetailPage"));
const JobsPage = React.lazy(() => import("@/pages/JobsPage"));
const JobDetailPage = React.lazy(() => import("@/pages/JobDetailPage"));
const CoursesPage = React.lazy(() => import("@/pages/CoursesPage"));
const CourseDetailPage = React.lazy(() => import("@/pages/CourseDetailPage"));
const BigCoursesPage = React.lazy(() => import("@/pages/BigCoursesPage"));
const BigCourseDetailPage = React.lazy(() => import("@/pages/BigCourseDetailPage"));
const LoginPage = React.lazy(() => import("@/pages/LoginPage"));
const RegisterPage = React.lazy(() => import("@/pages/RegisterPage"));
const NotFoundPage = React.lazy(() => import("@/pages/NotFoundPage"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

function GuestOnlyRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function PageFallback() {
  return (
    <div className="ns-container" style={{ paddingTop: 48 }}>
      <div className="ns-skeleton" style={{ height: 32, width: "40%", marginBottom: 16 }} />
      <div className="ns-skeleton" style={{ height: 180, width: "100%" }} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Layout>
              <Suspense fallback={<PageFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/internships" element={<InternshipsPage />} />
                  <Route path="/internships/:id" element={<InternshipDetailPage />} />
                  <Route path="/jobs" element={<JobsPage />} />
                  <Route path="/jobs/:id" element={<JobDetailPage />} />
                  <Route path="/courses" element={<CoursesPage />} />
                  <Route path="/courses/:id" element={<CourseDetailPage />} />
                  <Route path="/big-courses" element={<BigCoursesPage />} />
                  <Route path="/big-courses/:id" element={<BigCourseDetailPage />} />
                  <Route
                    path="/login"
                    element={
                      <GuestOnlyRoute>
                        <LoginPage />
                      </GuestOnlyRoute>
                    }
                  />
                  <Route
                    path="/register"
                    element={
                      <GuestOnlyRoute>
                        <RegisterPage />
                      </GuestOnlyRoute>
                    }
                  />
                  <Route path="/404" element={<NotFoundPage />} />
                  <Route path="*" element={<Navigate to="/404" replace />} />
                </Routes>
              </Suspense>
            </Layout>
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
