import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';

@Component({
  imports: [IonContent],
  selector: 'app-statistics',
  template: `
    <ion-content>
      <section class="page-content">
        <p class="page-kicker">PAGES, STORIES & TIME</p>
        <h1>Statistics</h1>
        <p class="page-description">A calm overview of the time and pages you spend with books.</p>
        <div class="empty-state">
          <span aria-hidden="true">▥</span>
          <p>Your reading highlights will appear here.</p>
        </div>
      </section>
    </ion-content>
  `,
})
export class StatisticsComponent {}
