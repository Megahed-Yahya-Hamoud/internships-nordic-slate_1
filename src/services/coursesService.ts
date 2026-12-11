import { ENDPOINTS } from "@/api/endpoints";
import { fetchResource } from "@/api/httpClient";
import { BigCourse, Course } from "@/types/models";

export function getCourses(signal?: AbortSignal): Promise<Course[]> {
  return fetchResource<Course[]>(ENDPOINTS.courses.list, { signal });
}

export function getCourseById(
  id: string | number,
  signal?: AbortSignal,
): Promise<Course> {
  return fetchResource<Course>(ENDPOINTS.courses.detail(id), { signal });
}

export function getBigCourses(signal?: AbortSignal): Promise<BigCourse[]> {
  return fetchResource<BigCourse[]>(ENDPOINTS.bigCourses.list, { signal });
}

export function getBigCourseById(
  id: string | number,
  signal?: AbortSignal,
): Promise<BigCourse> {
  return fetchResource<BigCourse>(ENDPOINTS.bigCourses.detail(id), { signal });
}
