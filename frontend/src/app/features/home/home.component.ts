import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';

@Component({
  imports: [IonContent],
  selector: 'app-home',
  template: `
    <ion-content>
      <section class="page-content">
        <p class="page-kicker">WELCOME TO YOUR READING ROOM</p>
        <h1>A quieter corner of the internet, just for your books.</h1>
        <p class="page-description">
          Your personal library is taking shape. This is where your reading life will come together.
        </p>
        <div class="welcome-card">
          <span class="welcome-sparkle" aria-hidden="true">✦</span>
          <div>
            <h2>Make yourself at home</h2>
            <p>Your home space is ready for the stories you want to keep close.</p>
          </div>
        </div>
      </section>
    </ion-content>
  `,
})
export class HomeComponent {}
