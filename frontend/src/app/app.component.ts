import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonApp, IonRouterOutlet } from '@ionic/angular';

const navigationItems = [
  { label: 'Home', path: '/home', icon: '⌂' },
  { label: 'Library', path: '/library', icon: '▤' },
  { label: 'Reading', path: '/reading', icon: '◷' },
  { label: 'Statistics', path: '/statistics', icon: '▥' },
  { label: 'Settings', path: '/settings', icon: '⚙' },
];

@Component({
  imports: [IonApp, IonRouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {
  protected readonly navigationItems = navigationItems;
}
