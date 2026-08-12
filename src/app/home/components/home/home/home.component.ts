import { Component } from '@angular/core';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';
import { HomeBodyComponent } from '../../home-body/home-body/home-body.component';
import { HomeNavbarComponent } from '../../home-navbar/home-navbar/home-navbar.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HomeBodyComponent,HomeNavbarComponent,RouterOutlet],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
