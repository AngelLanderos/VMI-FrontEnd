import { Ticket } from "../interface/TicketInterfaces";

export const TicketData: Ticket[] = [
  {
    title: "Solicitud de cambio en RADDIS",
    description: "Se desea agregar un nuevo botón que permita notificar al jefe directo",
    status: "Open",
    priority: "High",
    createdBy: "Karla Luevano",
    assignedTo: "Angel Landeros",
    createdAt: new Date(),
    updatedAt: new Date(),
    comments: [],
    area: "Recursos Humanos"
  },
  {
    title: "Error al guardar en módulo de usuarios",
    description: "Al intentar guardar un nuevo usuario, la aplicación lanza un error 500",
    status: "In Progress",
    priority: "Critical",
    createdBy: "Laura Gómez",
    assignedTo: "Angel Landeros",
    createdAt: new Date(),
    updatedAt: new Date(),
    comments: [],
    area: "Operaciones"
  },
  {
    title: "Sugerencia: Agregar vista de métricas al dashboard",
    description: "Estaría bien tener una sección con estadísticas del sistema en la pantalla principal",
    status: "Open",
    priority: "Low",
    createdBy: "Luis Mendoza",
    assignedTo: "",
    createdAt: new Date(),
    updatedAt: new Date(),
    comments: [],
    area: "Proyectos"
  },
  {
    title: "Bug visual en vista móvil",
    description: "El menú lateral no se colapsa correctamente en dispositivos móviles",
    status: "Resolved",
    priority: "Medium",
    createdBy: "Carlos Ramírez",
    assignedTo: "Emmanuel Pérez",
    createdAt: new Date("2024-06-15"),
    updatedAt: new Date(),
    comments: [],
    area: "Ventas"
  }
];
