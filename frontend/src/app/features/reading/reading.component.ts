import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';

@Component({
  imports: [IonContent],
  selector: 'app-reading',
  template: `
    <ion-content>
      <section class="page-content">
        <p class="page-kicker">YOUR READING LIFE</p>
        <h1>Reading</h1>
        <p class="page-description">
          A gentle place to keep your current reads and reading rhythm in view.
        </p>
        <div class="empty-state">
          <span aria-hidden="true">◷</span>
          <p>Your reading space is ready.</p>
        </div>
      </section>
    </ion-content>
  `,
})
export class ReadingComponent {}
