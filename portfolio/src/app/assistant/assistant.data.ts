import { Language } from '../portfolio.data';

/**
 * Localized interface copy for the portfolio assistant.
 */
export interface AssistantInterfaceCopy {
  launcher: string;
  title: string;
  status: string;
  greeting: string;
  suggestionsLabel: string;
  suggestions: readonly string[];
  inputLabel: string;
  userLabel: string;
  placeholder: string;
  send: string;
  close: string;
  localNote: string;
}

/**
 * Interface text shown by the portfolio assistant.
 */
export const assistantInterfaceCopy: Record<Language, AssistantInterfaceCopy> = {
  en: {
    launcher: 'Ask about Chaouki',
    title: 'Portfolio assistant',
    status: 'Runs locally',
    greeting:
      'Hi. I can answer questions about Chaouki’s experience, technical skills, and education.',
    suggestionsLabel: 'Try asking',
    suggestions: [
      'What are Chaouki’s main skills?',
      'What is his current role?',
      'Summarize his experience',
    ],
    inputLabel: 'Your question',
    userLabel: 'You',
    placeholder: 'Ask about skills, experience, or education',
    send: 'Send',
    close: 'Close portfolio assistant',
    localNote: 'No AI service is used. Your questions stay in this browser.',
  },
  fr: {
    launcher: 'Questionner sur Chaouki',
    title: 'Assistant du portfolio',
    status: 'Fonctionne localement',
    greeting:
      'Bonjour. Je peux répondre aux questions sur l’expérience, les compétences techniques et la formation de Chaouki.',
    suggestionsLabel: 'Questions suggérées',
    suggestions: [
      'Quelles sont les compétences principales de Chaouki ?',
      'Quel est son poste actuel ?',
      'Résume son expérience',
    ],
    inputLabel: 'Votre question',
    userLabel: 'Vous',
    placeholder: 'Compétences, expérience ou formation',
    send: 'Envoyer',
    close: 'Fermer l’assistant du portfolio',
    localNote: 'Aucun service d’IA n’est utilisé. Vos questions restent dans ce navigateur.',
  },
};
