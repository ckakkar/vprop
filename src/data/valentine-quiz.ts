/**
 * Valentine MCQ quiz: 20 questions, 4 options each.
 * correctIndex is 0-based: 0 = first option, 1 = second, 2 = third, 3 = fourth.
 * Update correctIndex for each question with the right answer (you can tell me the answers and I'll set them).
 */
export type QuizQuestion = {
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
};

export const VALENTINE_QUIZ_QUESTIONS: QuizQuestion[] = [
  { question: "What's the name of the package manager for Rust?", options: ["Node", "Brew", "Cargo", "Port"], correctIndex: 2 },
  { question: "Which flower is my favourite?", options: ["Tulip", "Rose", "Orchid", "Daisy"], correctIndex: 2 },
  { question: "What overstimulates me?", options: ["Overworking", "People needing me", "Anxiety", "Cafffiene"], correctIndex: 1 },
  { question: "What type of dog did I have?", options: ["G. Spherd", "Labrador", "Retriever", "Poodle"], correctIndex: 1 },
  { question: "What's my favourite sweet food?", options: ["Cake", "Chocolate", "Cookies", "Ice cream"], correctIndex: 0 },
  { question: "Which thing has calmed down the most through last year?", options: ["Roselyn's Pussy", "Roselyn's Tits", "Roselyn's Ass", "Roselyn's Hair"], correctIndex: 1 },
  { question: "What is my fovourite food item I tried in Bengaluru?", options: ["Vadda Dip", "Dosa", "Meghna's", "Socials"], correctIndex: 0 },
  { question: "What's my favourite movie genre?", options: ["Sci-fi", "Romance", "Action", "Hall-Mark"], correctIndex: 0 },
  { question: "Which is my Love language apart from touch?", options: ["Words", "Acts of Service", "Gifts", "Quality Time"], correctIndex: 1 },
  { question: "My biggest goal in life is to?", options: ["Become a millionaire", "Have a Happy family", "Be a good person", "Save Gotham for good"], correctIndex: 1 },
  { question: "What is the first gift you gave me?", options: ["You not being a catfish", "CK Jacket", "Old Navy Full Sleeve", "Apple Pencil"], correctIndex: 3 },
  { question: "Which animal did I wanted after watching a 'Birds of Prey'?", options: ["Shark", "Joker Fish", "Eagle", "Hyena"], correctIndex: 3 },
  { question: "What is the kink I have been super excited about trying?", options: ["CNC", "Anal", "Golden Shower", "Threesome"], correctIndex: 2 },
  { question: "What's my biggest insecurity?", options: ["My dick size", "My height", "My body", "My personality"], correctIndex: 2 },
  { question: "Where have I gotten a fracture before?(Pre 2023)", options: ["Ankle", "Knee", "Shoulder", "Hip"], correctIndex: 0 },
  { question: "What Love Language speaks to me the most?", options: ["Words", "Love and care", "Touch", "Math"], correctIndex: 2 },
  { question: "What did you order at that chinese place on the first date?", options: ["Pork Bun", "Chicken Tikka", "Chicken Hakka noodles", "Chicken Chow mein"], correctIndex: 3 },
  { question: "Which drink did I have the most while I was in my Alcholism Era?", options: ["Whisky", "Cheap Beer", "Everclear", "IPAs"], correctIndex: 3 },
  { question: "What was the happiest memory from my parent's divorce?", options: ["My mom coming to pick me up from school", "My dad trying to do better to win back my mom", "My grand mom taking care of me", "Nothing"], correctIndex: 0 },
  { question: "What is the only sure shot thing to stress me out?", options: ["Mom's Ragebait", "Drunk Dad", "Roselyn's breakup", "Tanmeh's Study"], correctIndex: 2 },
];

export function shuffleQuestions(questions: QuizQuestion[]): QuizQuestion[] {
  const copy = [...questions];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Number of questions she sees per round (appears as "10 questions") */
export const ROUND_SIZE = 10;

/** Pick a random set of ROUND_SIZE questions from the full pool (shuffle then take first ROUND_SIZE). */
export function pickRoundQuestions(pool: QuizQuestion[]): QuizQuestion[] {
  return shuffleQuestions(pool).slice(0, ROUND_SIZE);
}
