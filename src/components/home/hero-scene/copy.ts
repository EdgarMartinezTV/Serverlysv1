/** Words shown inside the 3D scene. hero.tsx (a Server Component) passes them
 * through t(), so /es gets Spanish without the scene needing the dictionary. */
export type SceneCopy = {
  labels: [title: string, line: string][];
  chat: { question: string; typing: string; answer: string };
};
