// クイズ出題・選択肢生成・集計の純粋ロジック

export const TOTAL_QUESTIONS = 5;
export const CHOICE_COUNT = 4;

export function shuffle(items, rng = Math.random) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createRound(
  pool,
  {
    questionCount = TOTAL_QUESTIONS,
    choiceCount = CHOICE_COUNT,
    rng = Math.random,
  } = {}
) {
  if (!Array.isArray(pool) || pool.length < choiceCount) {
    throw new Error(`At least ${choiceCount} fonts are required to build a round.`);
  }
  const actualCount = Math.min(questionCount, pool.length);
  const targets = shuffle(pool, rng).slice(0, actualCount);

  return targets.map((answer, index) => {
    const others = pool.filter((font) => font.id !== answer.id);
    const distractors = shuffle(others, rng).slice(0, choiceCount - 1);
    const choices = shuffle([answer, ...distractors], rng);
    return {
      index,
      answer,
      choices,
      selectedId: null,
      isCorrect: null,
    };
  });
}

export function answerQuestion(question, fontId) {
  if (!question || question.selectedId !== null) return question;
  const matched = question.choices.some((choice) => choice.id === fontId);
  if (!matched) return question;
  return {
    ...question,
    selectedId: fontId,
    isCorrect: fontId === question.answer.id,
  };
}

export function summarizeRound(questions, category = "latin") {
  const total = questions.length;
  const answered = questions.filter((q) => q.selectedId !== null).length;
  const correct = questions.filter((q) => q.isCorrect === true).length;
  const rate = total > 0 ? Math.round((correct / total) * 100) : 0;

  let message;
  if (correct === total) {
    message = "全問正解！字形の細部までしっかり見抜けています。";
  } else if (correct === total - 1) {
    message = "お見事！あと 1 問でパーフェクトです。";
  } else if (correct >= Math.ceil(total / 2)) {
    message = "いい調子です。書体ごとの特徴がつかめてきました。";
  } else if (correct >= 1) {
    message =
      category === "japanese"
        ? "まずはゴシック・明朝・丸ゴシックの区別や、かなの形から見分けるのがコツです。"
        : "まずはセリフの有無や文字幅、小文字の「a」「g」などから見分けるのがコツです。";
  } else {
    message = "サイズやウェイトを動かしながら見比べると、書体の違いが覚えやすくなります。";
  }

  return { total, answered, correct, rate, message };
}
