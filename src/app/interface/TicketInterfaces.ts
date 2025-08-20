export interface Ticket {
  title: string;
  description: string;
  status: string;
  priority: string;
  createdBy: string;
  assignedTo: string;
  createdAt:Date;
  updatedAt: Date;
  comments: TicketComment[];
  area: string;
}

export interface RouteInfo {
  path: string;
  title: string;
};


export interface newTicketParams {
  newPriority: string;
  newComment: TicketComment;
  newStatus: string;
  newResponsable: string;
  descripctionFilter: string;
}

export interface loginResponse {
  message: string;
  token: string;
  userFind: User;
  isNewUser: boolean;
};

export enum Color {
  blue,
  orange,
  green,
  red,
  grey,
  yellow,
  purple
}

export const ColorMap = {
  [Color.blue]: '#2563eb',
  [Color.orange]: '#f97316',
  [Color.green]: '#16a34a',
  [Color.red]: '#ef4444',
  [Color.grey]: '#111827',
  [Color.yellow]: '#eab308',
  [Color.purple]: '#8b5cf6',
};

export interface TicketComment {
  author: string,
  message: string,
  createdAt: Date;
  commentType: string
};

export type Status = 'Open' | 'In progress' | 'Resolved' | 'Closed' | 'Rejected' | 'Canceled' | 'On rework';

export enum Roles {
  user,
  manager,
  devStaff,
  devManager
}

export const RolMap = {
  [Roles.user] : 'Usuario',
  [Roles.manager] : 'Gerente de área',
  [Roles.devStaff] : 'Staff de desarrollo',
  [Roles.devManager] : 'Gerente de desarrollo'
}

export type UserRol = 'user' | 'devStaff' | 'manager' | 'devManager';

export interface User {
  username: string;
  email: string;
  password: string;
  area: string;
  rol: string;
  employeeId: number;
  isNewUser: boolean;
}
