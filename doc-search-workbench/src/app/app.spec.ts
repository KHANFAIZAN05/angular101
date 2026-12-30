import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render RxjsLab brand and Doc Search Workbench heading', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.brand')?.textContent).toContain('RxjsLab');
    expect(compiled.querySelector('h1')?.textContent).toContain('Doc Search Workbench');
  });

  it('should render search input and category/status filter controls', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('#doc-search-input')).toBeTruthy();
    expect(compiled.querySelector('#doc-category-select')).toBeTruthy();
    expect(compiled.querySelector('#doc-status-select')).toBeTruthy();
  });

  it('should render error banner cleanly without crashing when simulateError is enabled', async () => {
    vi.useFakeTimers();
    try {
      const fixture = TestBed.createComponent(App);
      const app = fixture.componentInstance as any;
      app.simulateError.set(true);
      fixture.detectChanges();

      await vi.advanceTimersByTimeAsync(1300);
      fixture.detectChanges();

      const banner = fixture.nativeElement.querySelector('.error-banner') as HTMLElement | null;
      expect(banner?.textContent).toContain('Simulated 500 from search API');
      expect(fixture.nativeElement.querySelector('.btn-retry')).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });
});
