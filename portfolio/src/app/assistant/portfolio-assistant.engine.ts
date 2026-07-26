import { copy, experiences, Language } from '../portfolio.data';

/**
 * Topics understood by the local portfolio assistant.
 */
export type AssistantIntent =
  | 'availability'
  | 'certifications'
  | 'current-role'
  | 'cv'
  | 'education'
  | 'experience'
  | 'languages'
  | 'location'
  | 'profile'
  | 'skills'
  | 'fallback';

interface IntentRule {
  intent: Exclude<AssistantIntent, 'fallback'>;
  keywords: readonly string[];
}

const intentRules: readonly IntentRule[] = [
  {
    intent: 'current-role',
    keywords: [
      'current role',
      'currently',
      'latest role',
      'now working',
      'poste actuel',
      'actuellement',
      'aujourd hui',
      'eib',
      'bei',
    ],
  },
  {
    intent: 'certifications',
    keywords: [
      'certification',
      'certifications',
      'certificate',
      'certified',
      'ckad',
      'kubernetes',
      'oca',
    ],
  },
  {
    intent: 'education',
    keywords: [
      'education',
      'degree',
      'diploma',
      'school',
      'study',
      'studied',
      'university',
      'formation',
      'diplome',
      'ecole',
      'etudes',
    ],
  },
  {
    intent: 'location',
    keywords: [
      'location',
      'located',
      'based',
      'live',
      'where',
      'localisation',
      'base',
      'habite',
      'ou est',
      'se trouve',
    ],
  },
  {
    intent: 'languages',
    keywords: ['languages', 'language', 'english', 'french', 'langues', 'langue', 'anglais', 'francais'],
  },
  {
    intent: 'cv',
    keywords: ['cv', 'resume', 'download', 'telecharger'],
  },
  {
    intent: 'availability',
    keywords: [
      'available',
      'availability',
      'contact',
      'hire',
      'opportunity',
      'disponible',
      'disponibilite',
      'contacter',
      'recruter',
      'opportunite',
    ],
  },
  {
    intent: 'skills',
    keywords: [
      'skill',
      'skills',
      'stack',
      'technology',
      'technologies',
      'technical',
      'java',
      'spring',
      'angular',
      'vue',
      'oracle',
      'database',
      'sql',
      'jenkins',
      'competence',
      'competences',
      'technique',
      'technologie',
    ],
  },
  {
    intent: 'experience',
    keywords: [
      'experience',
      'career',
      'client',
      'clients',
      'mission',
      'missions',
      'worked',
      'work history',
      'parcours',
      'carriere',
      'travaille',
    ],
  },
  {
    intent: 'profile',
    keywords: [
      'who is',
      'who are',
      'about',
      'profile',
      'introduce',
      'qui est',
      'profil',
      'presente',
      'a propos',
    ],
  },
];

function normalizeQuestion(question: string): string {
  return question
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, ' ')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

/**
 * Classifies a visitor question using deterministic local keyword matching.
 */
export function classifyAssistantQuestion(question: string): AssistantIntent {
  const normalizedQuestion = normalizeQuestion(question);

  if (!normalizedQuestion) {
    return 'fallback';
  }

  const searchableQuestion = ` ${normalizedQuestion} `;

  return (
    intentRules.find((rule) =>
      rule.keywords.some((keyword) => searchableQuestion.includes(` ${keyword} `)),
    )?.intent ?? 'fallback'
  );
}

function skillsAnswer(language: Language): string {
  const groups = copy[language].groups
    .map(([group, values]) => `${group}: ${values.split('|').join(', ')}`)
    .join('. ');

  return language === 'en'
    ? `Chaouki’s technical toolkit includes ${groups}.`
    : `La boîte à outils technique de Chaouki comprend ${groups}.`;
}

function experienceAnswer(language: Language): string {
  const clients = experiences[language].map((experience) => experience.client).join(', ');

  return language === 'en'
    ? `Chaouki has 6+ years of experience across five enterprise missions: ${clients}.`
    : `Chaouki possède plus de 6 ans d’expérience sur cinq missions majeures : ${clients}.`;
}

function currentRoleAnswer(language: Language): string {
  const currentRole = experiences[language][0];

  return language === 'en'
    ? `Chaouki currently works as a ${currentRole.role} with ${currentRole.company} for the ${currentRole.client}. ${currentRole.summary}`
    : `Chaouki travaille actuellement comme ${currentRole.role} chez ${currentRole.company} pour la ${currentRole.client}. ${currentRole.summary}`;
}

function credentialsAnswer(language: Language, type: 'certifications' | 'education'): string {
  const credentials = type === 'certifications'
    ? copy[language].items.slice(0, 2)
    : copy[language].items.slice(2);
  const summary = credentials
    .map(([year, name, institution]) => `${name} (${institution}, ${year})`)
    .join('; ');

  if (language === 'en') {
    return type === 'certifications'
      ? `Chaouki’s certifications are ${summary}.`
      : `Chaouki’s education includes ${summary}.`;
  }

  return type === 'certifications'
    ? `Les certifications de Chaouki sont : ${summary}.`
    : `La formation de Chaouki comprend : ${summary}.`;
}

/**
 * Returns a localized portfolio answer without calling a network or AI service.
 */
export function createAssistantAnswer(question: string, language: Language): string {
  const intent = classifyAssistantQuestion(question);

  switch (intent) {
    case 'skills':
      return skillsAnswer(language);
    case 'experience':
      return experienceAnswer(language);
    case 'current-role':
      return currentRoleAnswer(language);
    case 'certifications':
      return credentialsAnswer(language, 'certifications');
    case 'education':
      return credentialsAnswer(language, 'education');
    case 'location':
      return language === 'en'
        ? 'Chaouki is based in Luxembourg.'
        : 'Chaouki est basé au Luxembourg.';
    case 'languages':
      return language === 'en'
        ? 'Chaouki works professionally in French and English.'
        : 'Chaouki travaille professionnellement en français et en anglais.';
    case 'cv':
      return language === 'en'
        ? 'Use either “Download CV” button on this page. The downloaded PDF follows the selected EN or FR language.'
        : 'Utilisez l’un des boutons « Télécharger le CV » de cette page. Le PDF téléchargé correspond à la langue EN ou FR sélectionnée.';
    case 'availability':
      return language === 'en'
        ? `${copy.en.footerBody} Direct contact details are not published on this page, but the CV is available to download.`
        : `${copy.fr.footerBody} Les coordonnées directes ne sont pas publiées sur cette page, mais le CV peut être téléchargé.`;
    case 'profile':
      return `${copy[language].lead} ${copy[language].about}`;
    default:
      return language === 'en'
        ? 'I can answer questions about Chaouki’s skills, experience, current role, certifications, education, location, languages, or CV.'
        : 'Je peux répondre aux questions sur les compétences, l’expérience, le poste actuel, les certifications, la formation, la localisation, les langues ou le CV de Chaouki.';
  }
}
