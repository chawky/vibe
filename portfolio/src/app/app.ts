import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PortfolioAssistant } from './assistant/portfolio-assistant';
import { copy, experiences, Language } from './portfolio.data';

@Component({
  selector: 'app-root',
  imports: [PortfolioAssistant],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  protected readonly language = signal<Language>('en');
  protected readonly menuOpen = signal(false);
  protected readonly t = computed(() => copy[this.language()]);
  protected readonly jobs = computed(() => experiences[this.language()]);
  protected readonly cvUrl = computed(() =>
    this.language() === 'en' ? 'EN-chaouki-naili.pdf' : 'FR-chaouki-naili.pdf',
  );
  protected readonly featuredSkills = computed(() => {
    const groups = this.t().groups;

    return [
      ...this.list(groups[0][1]).slice(0, 4),
      ...this.list(groups[1][1]).slice(0, 1),
      ...this.list(groups[2][1]).slice(0, 1),
    ];
  });

  protected setLanguage(language: Language): void {
    this.language.set(language);
    this.menuOpen.set(false);
    this.document.documentElement.lang = language;

    const pageTitle = language === 'en'
      ? 'Chaouki Naili — Java EE Developer'
      : 'Chaouki Naili — Développeur Java EE';
    const description = copy[language].lead;
    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:locale', content: language === 'en' ? 'en_GB' : 'fr_FR' });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected list(value: string): string[] {
    return value.split('|');
  }

  protected preview(value: string): string {
    return this.list(value).slice(0, 4).join(' \u00b7 ');
  }
}
