import { Component, input } from '@angular/core';

@Component({
  selector: 'sidebar-header',
  imports: [],
  templateUrl: './sidebar-header.component.html',
})

export class SidebarHeaderComponent {

  currentUserName = input.required();

}
