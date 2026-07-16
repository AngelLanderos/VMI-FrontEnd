export interface CurrentUser {
  username: string;
  role: string;
  area: string;
  customer: any;
  VMIToken: string;
}

export interface User {
  username: string;
  email: string;
  area: string;
  rol: string;
  customer: string;
  isNewUser: boolean;
  isValid: boolean;
  currentValidationCode: string;
}

export enum Roles {
  user,
  manager,
  devStaff,
  devManager,
}

export interface loginResponse {
  message: string;
  token: string;
  userFind: User;
  customer: string[];
  isNewUser: boolean;
  VMIToken: string;
}
