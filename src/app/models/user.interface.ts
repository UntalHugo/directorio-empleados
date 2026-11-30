export interface UserCompany {
  department: string;
  name: string;
  title: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  image: string;
  company: UserCompany;
}

export interface UserResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}