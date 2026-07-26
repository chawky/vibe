import {
  classifyAssistantQuestion,
  createAssistantAnswer,
} from './portfolio-assistant.engine';

describe('portfolio assistant engine', () => {
  it('recognizes technical questions and individual technologies', () => {
    expect(classifyAssistantQuestion('What are his main skills?')).toBe('skills');
    expect(classifyAssistantQuestion('Does he work with Spring Boot?')).toBe('skills');
    expect(createAssistantAnswer('Does he know Angular?', 'en')).toContain('Angular');
  });

  it('prioritizes specific current-role and certification questions', () => {
    expect(classifyAssistantQuestion('What is his current role?')).toBe('current-role');
    expect(classifyAssistantQuestion('Does he have a Kubernetes certification?')).toBe(
      'certifications',
    );
    expect(createAssistantAnswer('What is his current role?', 'en')).toContain(
      'European Investment Bank',
    );
  });

  it('normalizes accents and understands French questions', () => {
    expect(classifyAssistantQuestion('Quelles sont ses compétences techniques ?')).toBe('skills');
    expect(classifyAssistantQuestion('Où est-il basé ?')).toBe('location');
    expect(createAssistantAnswer('Où est-il basé ?', 'fr')).toBe(
      'Chaouki est basé au Luxembourg.',
    );
  });

  it('matches complete keywords instead of fragments inside other words', () => {
    expect(classifyAssistantQuestion('What is his location?')).toBe('location');
    expect(classifyAssistantQuestion('Which database technologies does he know?')).toBe('skills');
  });

  it('answers education, CV, language, and availability topics', () => {
    expect(createAssistantAnswer('What did he study?', 'en')).toContain('Computer Science');
    expect(createAssistantAnswer('Can I download the CV?', 'en')).toContain('Download CV');
    expect(createAssistantAnswer('Which languages does he speak?', 'en')).toContain(
      'French and English',
    );
    expect(createAssistantAnswer('Is he available to hire?', 'en')).toContain(
      'Direct contact details are not published',
    );
  });

  it('returns a useful fallback for empty or unknown questions', () => {
    expect(classifyAssistantQuestion('')).toBe('fallback');
    expect(classifyAssistantQuestion('What is the weather?')).toBe('fallback');
    expect(createAssistantAnswer('What is the weather?', 'en')).toContain(
      'skills, experience, current role',
    );
  });
});
