import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Language } from '../portfolio.data';
import { PortfolioAssistant } from './portfolio-assistant';

describe('PortfolioAssistant', () => {
  let fixture: ComponentFixture<PortfolioAssistant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [PortfolioAssistant] }).compileComponents();
  });

  function createAssistant(language: Language = 'en'): HTMLElement {
    fixture = TestBed.createComponent(PortfolioAssistant);
    fixture.componentRef.setInput('language', language);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('opens and closes as an accessible dialog', () => {
    const page = createAssistant();
    const launcher = page.querySelector<HTMLButtonElement>('.assistant-launcher');

    expect(launcher?.textContent).toContain('Ask about Chaouki');
    expect(launcher?.getAttribute('aria-haspopup')).toBe('dialog');
    launcher?.click();
    fixture.detectChanges();

    const dialog = page.querySelector<HTMLElement>('[role=dialog]');
    expect(dialog).toBeTruthy();
    expect(page.querySelector<HTMLInputElement>('#assistant-question')).toBeTruthy();

    dialog?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(page.querySelector('.assistant-launcher')).toBeTruthy();
  });

  it('answers a suggested skills question locally', () => {
    const page = createAssistant();
    page.querySelector<HTMLButtonElement>('.assistant-launcher')?.click();
    fixture.detectChanges();

    page.querySelector<HTMLButtonElement>('.assistant-suggestions button')?.click();
    fixture.detectChanges();

    expect(page.querySelector('.user-message')?.textContent).toContain('main skills');
    expect(page.querySelectorAll('.assistant-message').length).toBe(2);
    expect(page.querySelectorAll('.assistant-message')[1].textContent).toContain('Spring Boot');
    expect(page.querySelector('.assistant-suggestions')).toBeNull();
  });

  it('submits a typed question and clears the input', () => {
    const page = createAssistant();
    page.querySelector<HTMLButtonElement>('.assistant-launcher')?.click();
    fixture.detectChanges();

    const input = page.querySelector<HTMLInputElement>('#assistant-question');
    const form = page.querySelector<HTMLFormElement>('.assistant-form');
    const sendButton = page.querySelector<HTMLButtonElement>('.assistant-form button');

    expect(sendButton?.disabled).toBeTrue();
    if (input) {
      input.value = 'What is his current role?';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    fixture.detectChanges();
    expect(sendButton?.disabled).toBeFalse();

    form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect(page.querySelectorAll('.assistant-message')[1].textContent).toContain(
      'European Investment Bank',
    );
    expect(input?.value).toBe('');
    expect(sendButton?.disabled).toBeTrue();
  });

  it('uses the selected portfolio language', () => {
    const page = createAssistant('fr');

    expect(page.querySelector('.assistant-launcher')?.textContent).toContain(
      'Questionner sur Chaouki',
    );
    page.querySelector<HTMLButtonElement>('.assistant-launcher')?.click();
    fixture.detectChanges();
    expect(page.querySelector('#assistant-title')?.textContent).toContain('Assistant du portfolio');
    expect(page.querySelector('.assistant-form > p')?.textContent).toContain(
      'Aucun service d’IA',
    );
  });
});
