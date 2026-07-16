import { Pipe, type PipeTransform } from '@angular/core';
import { Ticket } from '../interface/TicketInterfaces';

@Pipe({
  name: 'FilterTable',
})
export class FilterTablePipe implements PipeTransform {
  transform(tickets: Ticket[], status: string, priority: string): Ticket[] {
    return tickets.filter((ticket) => {
      const matchesStatus = status ? ticket.status === status : true;
      const matchesPriority = priority ? ticket.priority === priority : true;

      return matchesStatus && matchesPriority;
    });
  }
}
