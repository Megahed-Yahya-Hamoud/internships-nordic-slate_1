export type TrendingItem = {
  id: number | string;
  img: string;
  link: string;
};

export type Internship = {
  id: number | string;
  title: string;
  hint: string;
  category: string;
  img: string;
  img2?: string;
  country: string;
  salary: number;
  time: string;
  publication: string;
  skills: string[];
};

export type Job = {
  id: number | string;
  title: string;
  hint: string;
  category: string;
  img: string;
  country: string;
  salary: number;
  minSalary: number;
  maxSalary: number;
  publication: string;
  experience: string;
  skills: string[];
};

export type Course = {
  id: number | string;
  img: string;
  img2?: string;
  time: number;
  rate: number;
  title: string;
  student: string;
  link?: string;
};

export type BigCourse = {
  id: number | string;
  img: string;
  img2?: string;
  title: string;
  hint: string;
  time: number;
  price: string;
  offer: string;
  backGroundColor?: string;
};

export type UserAccount = {
  id?: number | string;
  username: string;
  email: string;
  password?: string;
};

export type OpportunityFilters = {
  q?: string;
  country?: string;
  salary_gte?: string | number;
  category?: string;
};
