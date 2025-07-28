import { Component, input } from '@angular/core';
import { RouteInfo } from '../../../interface/TicketInterfaces';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'sidebar-item',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar-item.component.html',
})

export class SidebarItemComponent {

  linkInfo = input.required<RouteInfo>()

}
