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
