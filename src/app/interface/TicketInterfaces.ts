export interface Ticket {
  title: string;
  description: string;
  status: string;
  priority: string;
  createdBy: string;
  assignedTo: string;
  createdAt:Date;
  updatedAt: Date;
  comments: string[];
  area: string;
}

export interface RouteInfo {
  path: string;
  title: string;
};


export interface newTicketParams {
  newPriority: string;
  newComment: string;
  newStatus: string;
  newResponsable: string;
  descripctionFilter: string;
}

export interface loginResponse {
  message: string;
  token: string;
  userFind: User;
};

export interface User {
  username: string;
  email: string;
  rol: string;
  area: string;
}
