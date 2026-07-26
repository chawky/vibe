import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Language } from '../portfolio.data';
import { assistantInterfaceCopy } from './assistant.data';
import { createAssistantAnswer } from './portfolio-assistant.engine';

interface AssistantMessage {
  id: number;
  role: 'assistant' | 'user';
  text: string;
}

/**
 * Accessible, zero-cost portfolio question assistant that runs entirely in the browser.
 */
@Component({
  selector: 'app-portfolio-assistant',
  imports: [],
  templateUrl: './portfolio-assistant.html',
  styleUrl: './portfolio-assistant.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioAssistant {
  readonly language = input.required<Language>();

  private readonly questionField = viewChild<ElementRef<HTMLInputElement>>('questionField');
  private readonly launcher = viewChild<ElementRef<HTMLButtonElement>>('launcher');
  private nextMessageId = 0;

  protected readonly isOpen = signal(false);
  protected readonly question = signal('');
  protected readonly messages = signal<AssistantMessage[]>([]);
  protected readonly assistantRole = 'assistant';
  protected readonly userRole = 'user';
  protected readonly t = computed(() => assistantInterfaceCopy[this.language()]);
  protected readonly canSend = computed(() => this.question().trim().length > 0);

  protected openAssistant(): void {
    this.isOpen.set(true);
    setTimeout(() => this.questionField()?.nativeElement.focus());
  }

  protected closeAssistant(): void {
    this.isOpen.set(false);
    setTimeout(() => this.launcher()?.nativeElement.focus());
  }

  protected updateQuestion(event: Event): void {
    this.question.set((event.target as HTMLInputElement).value);
  }

  protected askSuggestion(question: string): void {
    this.addExchange(question);
  }

  protected submitQuestion(event: Event): void {
    event.preventDefault();
    const question = this.question().trim();

    if (!question) {
      return;
    }

    this.addExchange(question);
  }

  private addExchange(question: string): void {
    const answer = createAssistantAnswer(question, this.language());

    this.messages.update((messages) => [
      ...messages,
      { id: this.nextMessageId++, role: 'user', text: question },
      { id: this.nextMessageId++, role: 'assistant', text: answer },
    ]);
    this.question.set('');
    setTimeout(() => this.questionField()?.nativeElement.focus());
  }
}
