function extractQuestionsFromLessons(lessons = []) {
  const seenQuestions = new Set();
  const questions = [];

  for (const lesson of lessons) {
    for (const step of lesson.steps || []) {
      if (step.quiz && Array.isArray(step.quiz.options) && step.quiz.options.length >= 2) {
        const key = step.quiz.question.trim().toLowerCase();
        if (!seenQuestions.has(key)) {
          seenQuestions.add(key);
          questions.push({
            id: `mcq-${lesson.id}-${step.id}`,
            topic: lesson.title,
            question: step.quiz.question,
            options: step.quiz.options,
            correctIndex: step.quiz.correctIndex,
            explanation: step.quiz.explanation || 'Review the lesson step to reinforce this concept.',
          });
        }
      }
    }

    for (const iq of lesson.interviewQuestions || []) {
      const key = iq.question.trim().toLowerCase();
      if (!seenQuestions.has(key)) {
        seenQuestions.add(key);
        questions.push({
          ...iq,
          topic: lesson.title,
        });
      }
    }
  }

  return questions;
}

function resolveDistractorPool(track, allTracks = []) {
  const trackInterviewPool = (track?.lessons || []).flatMap((l) => l.interviewQuestions || []);
  if (trackInterviewPool.length >= 4) return trackInterviewPool;
  return allTracks.flatMap((t) =>
    (t.lessons || []).flatMap((l) => l.interviewQuestions || [])
  );
}

/**
 * Builds a unified Final Course Quiz question pool across all lessons in a track.
 */
export function buildCourseFinalQuizPool(track, allTracks = []) {
  if (!track) return { questions: [], distractorPool: [] };
  return {
    questions: extractQuestionsFromLessons(track.lessons || []),
    distractorPool: resolveDistractorPool(track, allTracks),
  };
}

/**
 * Builds a Section Quiz pool scoped to the lessons inside a single module.
 */
export function buildModuleQuizPool(track, moduleObj, allTracks = []) {
  if (!track || !moduleObj) return { questions: [], distractorPool: [] };
  const moduleLessons = (moduleObj.lessonIds || [])
    .map((id) => (track.lessons || []).find((l) => l.id === id))
    .filter(Boolean);

  return {
    questions: extractQuestionsFromLessons(moduleLessons),
    distractorPool: resolveDistractorPool(track, allTracks),
  };
}
