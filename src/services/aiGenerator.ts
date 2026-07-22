import { Question, Difficulty } from '../types/quiz';

export interface AiGenerationRequest {
  sourceType: 'topic' | 'pdf' | 'notes' | 'youtube';
  sourceInput: string;
  count: number;
  difficulty: Difficulty;
  category: string;
}

export class AiQuizGenerator {
  public static async generateQuiz(req: AiGenerationRequest): Promise<Question[]> {
    // Simulate AI LLM latency for realistic UX feel
    await new Promise(resolve => setTimeout(resolve, 1500));

    const questions: Question[] = [];
    const topicTitle = req.sourceInput.trim() || req.category;

    for (let i = 1; i <= req.count; i++) {
      const q = this.createSyntheticQuestion(i, topicTitle, req.difficulty, req.sourceType, req.category);
      questions.push(q);
    }

    return questions;
  }

  private static createSyntheticQuestion(
    index: number,
    topic: string,
    difficulty: Difficulty,
    sourceType: string,
    category: string
  ): Question {
    const isCodeCategory = category.toLowerCase().includes('programming') || topic.toLowerCase().includes('code') || topic.toLowerCase().includes('react') || topic.toLowerCase().includes('python');

    if (isCodeCategory) {
      return {
        id: `ai-${Date.now()}-${index}`,
        category: category,
        topic: topic,
        difficulty: difficulty,
        questionText: `What will be the exact execution output of the following ${topic} snippet in a high-concurrency runtime?`,
        codeSnippet: `async function executeTask(id: number): Promise<string> {\n  const result = await Promise.race([\n    fetchData(id),\n    timeout(500)\n  ]);\n  return result ?? "FALLBACK";\n}`,
        options: [
          'Returns resolved data or "FALLBACK" if promise race times out',
          'Throws an unhandled promise rejection error immediately',
          'Blocks the main thread event loop for 500ms',
          'Returns undefined because Promise.race cannot accept arrays'
        ],
        correctAnswerIndex: 0,
        explanation: 'Promise.race resolves or rejects with the first promise that settles. If timeout resolves first with null/undefined, nullish coalescing returns "FALLBACK".',
        source: sourceType === 'pdf' ? 'PDF OCR' : sourceType === 'youtube' ? 'YouTube Transcript' : 'AI Prompt'
      };
    }

    const questionTemplates = [
      {
        text: `In the study of ${topic}, which fundamental law or principle governs the relationship between primary parameters under ${difficulty.toUpperCase()} conditions?`,
        options: [
          `The Principle of Conservation of Energy & Dynamic Equilibrium`,
          `The Law of Linear Entropy Minimization`,
          `The Inverse Square Saturation Directive`,
          `The Non-Euclidean Phase Shift Rule`
        ],
        correct: 0,
        explanation: `Under standard analytical frameworks for ${topic}, conservation of energy and dynamic equilibrium provide the foundational governing equations.`
      },
      {
        text: `When analyzing key metrics in ${topic}, what is the primary consequence of exceeding critical threshold values?`,
        options: [
          `System instability and exponential variance cascade`,
          `Linear increase in harmonic efficiency`,
          `Immediate drop in quantum latency to zero`,
          `Permanent lock on state mutation`
        ],
        correct: 0,
        explanation: `Exceeding critical threshold values in ${topic} disrupts standard equilibrium, causing non-linear variance cascades.`
      },
      {
        text: `Which architectural approach is considered best practice when scaling ${topic} solutions for enterprise real-time workloads?`,
        options: [
          `Decoupled asynchronous event-driven microservices with Redis caching`,
          `Monolithic single-threaded file system polling`,
          `Synchronous database locking with zero memory cache`,
          `Manual batch file transmission over standard HTTP`
        ],
        correct: 0,
        explanation: `Asynchronous event-driven microservices allow high throughput, low-latency state synchronization, and fault isolation.`
      },
      {
        text: `According to recent research in ${topic}, which parameter exhibits the highest statistical correlation with peak performance?`,
        options: [
          `Adaptive Latency Optimization & Precision Calibration`,
          `Static Memory Overhead Allocation`,
          `Fixed Rate Polling Frequency`,
          `Uncompressed Payload Size`
        ],
        correct: 0,
        explanation: `Adaptive latency optimization continuously adjusts parameters based on runtime conditions, yielding peak efficiency.`
      }
    ];

    const tpl = questionTemplates[(index - 1) % questionTemplates.length];

    return {
      id: `ai-${Date.now()}-${index}`,
      category: category,
      topic: topic,
      difficulty: difficulty,
      questionText: `[${sourceType.toUpperCase()} AI Quiz Q${index}] ${tpl.text}`,
      options: tpl.options,
      correctAnswerIndex: tpl.correct,
      explanation: tpl.explanation,
      source: sourceType === 'pdf' ? 'PDF OCR' : sourceType === 'youtube' ? 'YouTube Transcript' : 'AI Prompt'
    };
  }

  // Calculate next recommended question difficulty based on user ELO & accuracy
  public static calculateAdaptiveDifficulty(rating: number, winRate: number, currentStreak: number): Difficulty {
    if (rating >= 2100 || currentStreak >= 5) return 'expert';
    if (rating >= 1700 || currentStreak >= 3) return 'hard';
    if (rating >= 1300 || winRate > 50) return 'medium';
    return 'easy';
  }
}
