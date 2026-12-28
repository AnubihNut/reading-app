import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

@Component({
  imports: [IonContent, RouterLink],
  selector: 'app-not-found',
  template: `
    <ion-content>
      <section class="page-content">
        <p class="page-kicker">WRONG TURN</p>
        <h1>We could not find that page.</h1>
        <p class="page-description"><a routerLink="/home">Return to your reading room</a>.</p>
      </section>
    </ion-content>
  `,
})
export class NotFoundComponent {}
