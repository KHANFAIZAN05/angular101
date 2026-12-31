import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render ApiLab brand and all 7 data-fetching tabs', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.brand')?.textContent).toContain('ApiLab');
    expect(compiled.querySelectorAll('.tabs-bar a').length).toBe(7);
  });

  it('should define lazy routes for all 7 techniques', () => {
    const lazyRoutes = routes.filter((r) => typeof r.loadComponent === 'function');
    expect(lazyRoutes.length).toBe(7);
  });
});
