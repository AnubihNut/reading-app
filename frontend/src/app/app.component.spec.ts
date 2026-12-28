import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideIonicAngular } from '@ionic/angular';
import { App } from './app.component';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideIonicAngular()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should provide the five primary navigation links', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const links = Array.from(compiled.querySelectorAll('.primary-navigation a')).map((link) =>
      link.getAttribute('aria-label'),
    );

    expect(links).toEqual(
      expect.arrayContaining(['Home', 'Library', 'Reading', 'Statistics', 'Settings']),
    );
  });

  it('should redirect the default route to home', async () => {
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/');

    expect(router.url).toBe('/home');
  });

  it.each(['home', 'library', 'reading', 'statistics', 'settings'])(
    'should navigate to the %s feature route',
    async (path) => {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const router = TestBed.inject(Router);

      await router.navigateByUrl(`/${path}`);

      expect(router.url).toBe(`/${path}`);
      expect(router.routerState.snapshot.root.firstChild?.routeConfig?.path).toBe(path);
    },
  );

  it('should navigate unknown paths to the not-found route', async () => {
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/not-a-route');

    expect(router.url).toBe('/not-a-route');
    expect(router.routerState.snapshot.root.firstChild?.routeConfig?.path).toBe('**');
  });
});
