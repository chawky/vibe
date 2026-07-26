import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  afterEach(() => {
    TestBed.inject(DOCUMENT).documentElement.lang = 'en';
  });

  it('creates the portfolio', () => {
    expect(TestBed.createComponent(App).componentInstance).toBeTruthy();
  });

  it('renders the complete English portfolio without corrupted characters', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('h1')?.textContent).toContain('Engineering enterprise software');
    expect(page.querySelectorAll('.experience-card').length).toBe(5);
    expect(page.querySelector('.expertise-panel')?.textContent).not.toContain(' ? ');
    expect(page.textContent).not.toMatch(/â|Ã|Â/);
  });

  it('surfaces core skills before the experience section', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    const featuredSkills = Array.from(page.querySelectorAll('.hero-stack li')).map((item) =>
      item.textContent?.trim(),
    );
    const skillsSection = page.querySelector('#skills');
    const experienceSection = page.querySelector('#experience');

    expect(featuredSkills.some((skill) => skill?.startsWith('Java 8'))).toBeTrue();
    expect(featuredSkills).toContain('Spring Boot');
    expect(featuredSkills).toContain('Angular');
    expect(page.querySelectorAll('.expertise-group').length).toBe(4);
    expect(skillsSection?.compareDocumentPosition(experienceSection as Node)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it('switches visible copy, metadata, and accessibility labels to French', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    const frenchButton = Array.from(page.querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === 'FR',
    );

    frenchButton?.click();
    fixture.detectChanges();

    const document = TestBed.inject(DOCUMENT);
    expect(page.querySelector('h1')?.textContent).toContain('Concevoir des logiciels');
    expect(page.querySelector('.skip-link')?.textContent).toContain('Aller au contenu');
    expect(page.querySelector('.menu-button')?.getAttribute('aria-label')).toContain('navigation');
    expect(document.documentElement.lang).toBe('fr');
    expect(document.title).toContain('Développeur Java EE');
  });

  it('uses subpath-safe localized CV links on both download actions', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;

    expect(Array.from(page.querySelectorAll<HTMLAnchorElement>('a[download]')).every(
      (link) => link.getAttribute('href') === 'EN-chaouki-naili.pdf',
    )).toBeTrue();

    const frenchButton = Array.from(page.querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === 'FR',
    );
    frenchButton?.click();
    fixture.detectChanges();

    expect(Array.from(page.querySelectorAll<HTMLAnchorElement>('a[download]')).every(
      (link) => link.getAttribute('href') === 'FR-chaouki-naili.pdf',
    )).toBeTrue();
  });

  it('opens and closes the mobile navigation accessibly', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const page = fixture.nativeElement as HTMLElement;
    const menuButton = page.querySelector<HTMLButtonElement>('.menu-button');
    const navigation = page.querySelector<HTMLElement>('#primary-navigation');

    expect(menuButton?.getAttribute('aria-expanded')).toBe('false');
    menuButton?.click();
    fixture.detectChanges();
    expect(menuButton?.getAttribute('aria-expanded')).toBe('true');
    expect(navigation?.classList.contains('is-open')).toBeTrue();

    navigation?.querySelector<HTMLAnchorElement>('a')?.click();
    fixture.detectChanges();
    expect(menuButton?.getAttribute('aria-expanded')).toBe('false');
  });
});