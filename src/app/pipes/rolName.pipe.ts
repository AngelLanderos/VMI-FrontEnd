import { Pipe, type PipeTransform } from '@angular/core';
import { RolMap, Roles } from '../interface/TicketInterfaces';

@Pipe({
  name: 'RolName',
})
export class RolNamePipe implements PipeTransform {

  transform(rol: string): unknown {
    return RolMap[this.getRol(rol)]
  }

  private getRol(rol: string) : Roles {

    switch(rol.toLowerCase()){
      case 'user':
        return Roles.user
      case 'manager':
        return Roles.manager
      case 'devstaff':
        return Roles.devStaff
      case 'devmanager':
        return Roles.devManager
      default:
        return Roles.user
    };
  }
}
