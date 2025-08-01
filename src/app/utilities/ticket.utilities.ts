export class TicketUtilites {

  static switchTicketFilter(role: string, userName: string, area: string){

    switch(role){

      case 'user':
        return {
          createdBy: userName,
        };

      case 'manager':
        return {
          area: area
        };

      default:
        return {}

    }

  }

}
