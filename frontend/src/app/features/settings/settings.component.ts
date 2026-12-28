import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';

@Component({
  imports: [IonContent],
  selector: 'app-settings',
  template: `
    <ion-content>
      <section class="page-content">
        <p class="page-kicker">MAKE IT YOURS</p>
        <h1>Settings</h1>
        <p class="page-description">A place for your account and reading room preferences.</p>
        <div class="empty-state">
          <span aria-hidden="true">⚙</span>
          <p>Your preferences will live here.</p>
        </div>
      </section>
    </ion-content>
  `,
})
export class SettingsComponent {}
