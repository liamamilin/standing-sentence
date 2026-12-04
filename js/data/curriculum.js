import { stage1 } from "./stage1.js";
import { stage2 } from "./stage2.js";
import { stage3 } from "./stage3.js";
import { stage4 } from "./stage4.js";
import { stage5 } from "./stage5.js";
import { diagnostic } from "./diagnostic.js";

export const stages = [stage1, stage2, stage3, stage4, stage5];

export const lessons = stages.flatMap((stage) =>
  stage.lessons.map((lesson) => ({
    ...lesson,
    stageId: stage.id,
    stageTitle: stage.title,
    stageZh: stage.zh
  }))
);

export function lessonById(id) {
  return lessons.find((l) => l.id === id) || null;
}

export function neighborLessons(id) {
  const idx = lessons.findIndex((l) => l.id === id);
  return {
    prev: idx > 0 ? lessons[idx - 1] : null,
    next: idx >= 0 && idx < lessons.length - 1 ? lessons[idx + 1] : null
  };
}

export const glossary = lessons.flatMap((lesson) =>
  (lesson.terms || []).map((t) => ({
    ...t,
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    stageId: lesson.stageId
  }))
);

export const memoryCards = lessons.flatMap((lesson) =>
  (lesson.recall || []).map((card) => ({
    ...card,
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    stageId: lesson.stageId
  }))
);

export { diagnostic };
