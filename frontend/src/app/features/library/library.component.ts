import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';

@Component({
  imports: [IonContent],
  selector: 'app-library',
  template: `
    <ion-content>
      <section class="page-content">
        <p class="page-kicker">YOUR COLLECTION</p>
        <h1>My Library</h1>
        <p class="page-description">
          A home for the books you have read, are reading, and hope to read.
        </p>
        <div class="empty-state">
          <span aria-hidden="true">▤</span>
          <p>Your shelves will live here.</p>
        </div>
      </section>
    </ion-content>
  `,
})
export class LibraryComponent {}
