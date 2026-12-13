import {
  CATEGORIES,
  MODES,
  getFontsByPool,
  loadFontFace,
} from "./fonts.js?v=0.5.0";
import {
  TOTAL_QUESTIONS,
  createRound,
  answerQuestion,
  summarizeRound,
} from "./quiz.js?v=0.1.0";
import {
  bindRadioGroup,
  bindTabs,
} from "https://r67018.com/ui/src/js/tabs.js?v=0.2.0";

const DEFAULT_PARAMS = {
  weight: 400,
  tracking: 0, // 0.01em 単位 (-6 .. 24)
  leading: 145, // 0.01 倍単位 (100 .. 200)
  italic: false,
};

const PARAGRAPH_AUTO_SIZE = 26;

const state = {
  phase: "start", // "start" | "playing" | "result"
  category: "latin",
  mode: "famous",
  lastPlayedCategory: null,
  presetId: "pangram",
  customText: CATEGORIES.latin.presets[0].text,
  params: {
    size: CATEGORIES.latin.defaultSize,
    ...DEFAULT_PARAMS,
  },
  autoShrunkForParagraph: false,
  questions: [],
  currentIndex: 0,
  isLoading: false,
};

let loadToken = 0;

// DOM 参照: スタート画面
const startViewEl = document.getElementById("start-view");
const startCategoriesEl = document.getElementById("start-categories");
const startModesEl = document.getElementById("start-modes");
const modeDescFamousEl = document.getElementById("mode-desc-famous");
const modeDescEssentialEl = document.getElementById("mode-desc-essential");
const modeCountFamousEl = document.getElementById("mode-count-famous");
const modeCountEssentialEl = document.getElementById("mode-count-essential");
const startSummaryEl = document.getElementById("start-summary");
const startBtn = document.getElementById("start-btn");

// DOM 参照: クイズ中ツールバー
const quizToolbarEl = document.getElementById("quiz-toolbar");
const backToStartBtn = document.getElementById("back-to-start-btn");
const activeCategoryChipEl = document.getElementById("active-category-chip");
const activeModeChipEl = document.getElementById("active-mode-chip");
const questionCounterEl = document.getElementById("question-counter");
const progressPipsEl = document.getElementById("progress-pips");
const scoreCounterEl = document.getElementById("score-counter");
const restartBtn = document.getElementById("restart-btn");

// DOM 参照: クイズ画面
const quizViewEl = document.getElementById("quiz-view");
const presetTabsEl = document.getElementById("preset-tabs");
const italicToggleBtn = document.getElementById("italic-toggle");
const specimenLoadingEl = document.getElementById("specimen-loading");
const specimenTextEl = document.getElementById("specimen-text");
const customTextInput = document.getElementById("custom-text");

const resetParamsBtn = document.getElementById("reset-params");
const sizeInput = document.getElementById("param-size");
const weightInput = document.getElementById("param-weight");
const trackingInput = document.getElementById("param-tracking");
const leadingInput = document.getElementById("param-leading");
const sizeValEl = document.getElementById("param-size-val");
const weightValEl = document.getElementById("param-weight-val");
const trackingValEl = document.getElementById("param-tracking-val");
const leadingValEl = document.getElementById("param-leading-val");

const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const feedbackBadgeEl = document.getElementById("feedback-badge");
const feedbackTitleEl = document.getElementById("feedback-title");
const feedbackChipsEl = document.getElementById("feedback-chips");
const feedbackUsageEl = document.getElementById("feedback-usage");
const feedbackDescEl = document.getElementById("feedback-desc");
const studyGlyphsEl = document.getElementById("study-glyphs");
const memorizeTipEl = document.getElementById("memorize-tip");
const nextBtn = document.getElementById("next-btn");
const nextBtnLabelEl = document.getElementById("next-btn-label");

const compareWrapEl = document.getElementById("compare-wrap");
const compareAnswerNameEl = document.getElementById("compare-answer-name");
const compareAnswerSampleEl = document.getElementById("compare-answer-sample");
const compareSelectedNameEl = document.getElementById("compare-selected-name");
const compareSelectedSampleEl = document.getElementById(
  "compare-selected-sample"
);

// DOM 参照: 結果画面
const resultViewEl = document.getElementById("result-view");
const resultCategoryChipEl = document.getElementById("result-category-chip");
const resultModeChipEl = document.getElementById("result-mode-chip");
const resultRateEl = document.getElementById("result-rate");
const resultScoreEl = document.getElementById("result-score");
const resultTotalEl = document.getElementById("result-total");
const resultMessageEl = document.getElementById("result-message");
const playAgainBtn = document.getElementById("play-again-btn");
const backToModesBtn = document.getElementById("back-to-modes-btn");
const reviewListEl = document.getElementById("review-list");

function currentQuestion() {
  return state.questions[state.currentIndex] ?? null;
}

function getSpecimenDisplayText() {
  return state.customText;
}

function formatTracking(raw) {
  const val = raw / 100;
  const sign = val > 0 ? "+" : "";
  return `${sign}${val.toFixed(2)}em`;
}

function formatLeading(raw) {
  return (raw / 100).toFixed(2);
}

function setRangeTrack(inputEl) {
  const min = Number(inputEl.min);
  const max = Number(inputEl.max);
  const val = Number(inputEl.value);
  const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
  inputEl.style.setProperty(
    "--range-track",
    `linear-gradient(to right, var(--accent) 0%, var(--accent) ${pct}%, var(--border) ${pct}%, var(--border) 100%)`
  );
}

function applySpecimenStyles(el) {
  el.style.setProperty("--specimen-size", `${state.params.size}px`);
  el.style.setProperty("--specimen-weight", String(state.params.weight));
  el.style.setProperty(
    "--specimen-tracking",
    `${(state.params.tracking / 100).toFixed(2)}em`
  );
  el.style.setProperty("--specimen-leading", formatLeading(state.params.leading));
  const useItalic = state.category === "latin" && state.params.italic;
  el.style.setProperty("--specimen-style", useItalic ? "italic" : "normal");
}

function renderStartScreen() {
  const category = CATEGORIES[state.category];
  const mode = MODES[state.mode];
  const famousCount = getFontsByPool(state.category, "famous").length;
  const essentialCount = getFontsByPool(state.category, "essential").length;

  modeDescFamousEl.textContent = MODES.famous.descriptions[state.category];
  modeDescEssentialEl.textContent = MODES.essential.descriptions[state.category];
  modeCountFamousEl.textContent = `${famousCount} 書体からランダム ${TOTAL_QUESTIONS} 問`;
  modeCountEssentialEl.textContent = `${essentialCount} 書体からランダム ${TOTAL_QUESTIONS} 問`;

  startSummaryEl.textContent = `${category.label} · ${mode.label}（全 ${TOTAL_QUESTIONS} 問 / 4 択）`;
  startCategoryRadio.setValue(state.category, { silent: true });
  startModeRadio.setValue(state.mode, { silent: true });
}

function renderParams() {
  sizeInput.value = String(state.params.size);
  weightInput.value = String(state.params.weight);
  trackingInput.value = String(state.params.tracking);
  leadingInput.value = String(state.params.leading);

  sizeValEl.textContent = `${state.params.size}px`;
  weightValEl.textContent = String(state.params.weight);
  trackingValEl.textContent = formatTracking(state.params.tracking);
  leadingValEl.textContent = formatLeading(state.params.leading);

  setRangeTrack(sizeInput);
  setRangeTrack(weightInput);
  setRangeTrack(trackingInput);
  setRangeTrack(leadingInput);

  const isLatin = state.category === "latin";
  italicToggleBtn.classList.toggle("hidden", !isLatin);
  italicToggleBtn.setAttribute(
    "aria-pressed",
    isLatin && state.params.italic ? "true" : "false"
  );

  applySpecimenStyles(specimenTextEl);
  applySpecimenStyles(studyGlyphsEl);
  applySpecimenStyles(compareAnswerSampleEl);
  applySpecimenStyles(compareSelectedSampleEl);
}

function renderSpecimenContent() {
  const text = getSpecimenDisplayText();
  const isEmpty = text.trim().length === 0;
  specimenTextEl.classList.toggle("is-empty", isEmpty);
  specimenTextEl.textContent = isEmpty
    ? "下の入力欄に文字を入れると、ここに表示されます。"
    : text;

  const compareText = isEmpty
    ? CATEGORIES[state.category].presets[0].text
    : text;
  compareAnswerSampleEl.textContent = compareText;
  compareSelectedSampleEl.textContent = compareText;
}

function renderHeaderStatus() {
  const summary = summarizeRound(state.questions, state.category);
  const displayIndex = Math.min(state.currentIndex + 1, summary.total);

  activeCategoryChipEl.textContent = CATEGORIES[state.category].label;
  activeModeChipEl.textContent = MODES[state.mode].label;
  questionCounterEl.textContent = `Q ${displayIndex} / ${summary.total}`;
  scoreCounterEl.textContent = `正解 ${summary.correct}`;

  progressPipsEl.replaceChildren();
  state.questions.forEach((q, idx) => {
    const pip = document.createElement("span");
    pip.className = "pip";
    if (q.isCorrect === true) {
      pip.classList.add("is-correct");
    } else if (q.isCorrect === false) {
      pip.classList.add("is-wrong");
    } else if (idx === state.currentIndex) {
      pip.classList.add("is-current");
    }
    progressPipsEl.append(pip);
  });
}

function renderChoices() {
  const q = currentQuestion();
  choicesEl.replaceChildren();
  if (!q) return;

  const answered = q.selectedId !== null;

  q.choices.forEach((font, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.dataset.fontId = font.id;
    btn.disabled = answered || state.isLoading;

    const main = document.createElement("span");
    main.className = "choice-main";

    const kbd = document.createElement("span");
    kbd.className = "kbd";
    kbd.textContent = String(idx + 1);

    const name = document.createElement("span");
    name.className = "choice-name";
    name.textContent = font.name;

    main.append(kbd, name);

    const tag = document.createElement("span");
    tag.className = "choice-tag";

    if (answered) {
      if (font.id === q.answer.id) {
        btn.classList.add("is-correct");
        tag.textContent = "正解";
      } else if (font.id === q.selectedId) {
        btn.classList.add("is-wrong");
        tag.textContent = "あなたの回答";
      } else {
        btn.classList.add("is-dimmed");
      }
    }

    btn.append(main, tag);
    choicesEl.append(btn);
  });
}

function createChip(text, extraClass = "") {
  const span = document.createElement("span");
  span.className = extraClass ? `chip ${extraClass}` : "chip";
  span.textContent = text;
  return span;
}

function renderStudyGlyphs(font) {
  studyGlyphsEl.replaceChildren();
  const points = font.watchPoints ?? [];
  points.forEach((point) => {
    const li = document.createElement("li");
    li.className = "glyph-card";

    const charEl = document.createElement("span");
    charEl.className = "glyph-char";
    charEl.style.fontFamily = `"${font.family}"`;
    charEl.textContent = point.glyph;

    const body = document.createElement("div");
    body.className = "glyph-body";

    const label = document.createElement("span");
    label.className = "glyph-label";
    label.textContent = point.label;

    const note = document.createElement("p");
    note.className = "glyph-note";
    note.textContent = point.note;

    body.append(label, note);
    li.append(charEl, body);
    studyGlyphsEl.append(li);
  });

  // 注目文字に固有のグリフ（和文漢字・かな等）も確実に読み込む
  const glyphText = points.map((p) => p.glyph).join("");
  if (glyphText) {
    loadFontFace(font, {
      text: glyphText,
      weight: state.params.weight,
      style: state.category === "latin" && state.params.italic ? "italic" : "normal",
    });
  }
}

function renderFeedback() {
  const q = currentQuestion();
  if (!q || q.selectedId === null) {
    feedbackEl.classList.add("hidden");
    feedbackEl.classList.remove("is-correct", "is-wrong");
    compareWrapEl.classList.add("hidden");
    return;
  }

  const { answer, isCorrect, selectedId } = q;
  feedbackEl.classList.remove("hidden");
  feedbackEl.classList.toggle("is-correct", isCorrect);
  feedbackEl.classList.toggle("is-wrong", !isCorrect);

  feedbackBadgeEl.className = `feedback-badge ${isCorrect ? "is-correct" : "is-wrong"}`;
  feedbackBadgeEl.textContent = isCorrect ? "正解" : "不正解";
  feedbackTitleEl.textContent = answer.name;

  feedbackChipsEl.replaceChildren(
    createChip(answer.classification, "cat"),
    createChip(`${answer.designer} · ${answer.year}`),
    createChip(answer.weightInfo)
  );
  feedbackUsageEl.textContent = answer.usage ? `よく使われる場面: ${answer.usage}` : "";
  feedbackUsageEl.classList.toggle("hidden", !answer.usage);
  feedbackDescEl.textContent = answer.features;

  renderStudyGlyphs(answer);
  applySpecimenStyles(studyGlyphsEl);
  memorizeTipEl.textContent = answer.memorizeTip ?? "";

  const isLast = state.currentIndex >= state.questions.length - 1;
  nextBtnLabelEl.textContent = isLast ? "結果を見る →" : "次の問題へ →";

  if (!isCorrect) {
    const selectedFont = q.choices.find((c) => c.id === selectedId);
    if (selectedFont) {
      compareWrapEl.classList.remove("hidden");
      compareAnswerNameEl.textContent = `${answer.name}（${answer.classification}）`;
      compareSelectedNameEl.textContent = `${selectedFont.name}（${selectedFont.classification}）`;
      compareAnswerSampleEl.style.fontFamily = `"${answer.family}"`;
      compareSelectedSampleEl.style.fontFamily = `"${selectedFont.family}"`;
      renderSpecimenContent();
      applySpecimenStyles(compareAnswerSampleEl);
      applySpecimenStyles(compareSelectedSampleEl);

      loadFontFace(selectedFont, {
        text: getSpecimenDisplayText(),
        weight: state.params.weight,
        style: state.category === "latin" && state.params.italic ? "italic" : "normal",
      });
    }
  } else {
    compareWrapEl.classList.add("hidden");
  }
}

function renderResult() {
  const summary = summarizeRound(state.questions, state.category);
  const category = CATEGORIES[state.category];
  const mode = MODES[state.mode];

  resultCategoryChipEl.textContent = category.label;
  resultModeChipEl.textContent = mode.label;
  resultRateEl.textContent = `正答率 ${summary.rate}%`;
  resultScoreEl.textContent = String(summary.correct);
  resultTotalEl.textContent = `/ ${summary.total} 正解`;
  resultMessageEl.textContent = summary.message;

  reviewListEl.replaceChildren();
  state.questions.forEach((q, idx) => {
    const li = document.createElement("li");
    li.className = "surface review-card";

    const head = document.createElement("div");
    head.className = "review-card-head";

    const titleGroup = document.createElement("div");
    titleGroup.className = "review-card-title-group";

    const qnum = document.createElement("span");
    qnum.className = "meta-mono review-qnum";
    qnum.textContent = `Q${idx + 1}`;

    const badge = document.createElement("span");
    badge.className = `status-badge ${q.isCorrect ? "success" : "danger"}`;
    badge.textContent = q.isCorrect ? "正解" : "不正解";

    const name = document.createElement("span");
    name.className = "review-font-name";
    name.textContent = q.answer.name;

    titleGroup.append(
      qnum,
      badge,
      name,
      createChip(q.answer.classification, "cat"),
      createChip(`${q.answer.designer} · ${q.answer.year}`)
    );

    head.append(titleGroup);

    if (!q.isCorrect && q.selectedId) {
      const picked = q.choices.find((c) => c.id === q.selectedId);
      if (picked) {
        const wrongNote = document.createElement("span");
        wrongNote.className = "review-wrong-note";
        wrongNote.textContent = `あなたの回答: ${picked.name}`;
        head.append(wrongNote);
      }
    }

    const preview = document.createElement("p");
    preview.className = "review-preview";
    preview.style.fontFamily = `"${q.answer.family}"`;
    preview.textContent = q.answer.previewText;

    const study = document.createElement("div");
    study.className = "review-study";

    if (q.answer.usage) {
      const usageEl = document.createElement("p");
      usageEl.className = "review-usage";
      usageEl.textContent = `よく使われる場面: ${q.answer.usage}`;
      study.append(usageEl);
    }

    const points = q.answer.watchPoints ?? [];
    if (points.length > 0) {
      const glyphsRow = document.createElement("div");
      glyphsRow.className = "review-glyphs";
      points.forEach((point) => {
        const pill = document.createElement("span");
        pill.className = "review-glyph-pill";

        const sample = document.createElement("span");
        sample.className = "review-glyph-sample";
        sample.style.fontFamily = `"${q.answer.family}"`;
        sample.textContent = point.glyph;

        const text = document.createElement("span");
        text.textContent = point.label;

        pill.append(sample, text);
        glyphsRow.append(pill);
      });
      study.append(glyphsRow);
    }

    if (q.answer.memorizeTip) {
      const tip = document.createElement("p");
      tip.className = "review-tip";
      tip.textContent = q.answer.memorizeTip;
      study.append(tip);
    }

    li.append(head, preview, study);
    reviewListEl.append(li);
  });
}

function renderAll() {
  const isStart = state.phase === "start";
  const isPlaying = state.phase === "playing";
  const isResult = state.phase === "result";

  startViewEl.classList.toggle("hidden", !isStart);
  quizToolbarEl.classList.toggle("hidden", !isPlaying);
  quizViewEl.classList.toggle("hidden", !isPlaying);
  resultViewEl.classList.toggle("hidden", !isResult);

  if (isStart) {
    renderStartScreen();
    return;
  }

  if (isPlaying) {
    renderHeaderStatus();
    renderParams();
    renderSpecimenContent();
    renderChoices();
    renderFeedback();
    return;
  }

  if (isResult) {
    renderResult();
  }
}

async function showCurrentQuestion() {
  const q = currentQuestion();
  if (!q) return;

  const token = ++loadToken;
  state.isLoading = true;
  specimenLoadingEl.classList.remove("hidden");
  specimenTextEl.classList.add("hidden");
  renderAll();

  const useItalic = state.category === "latin" && state.params.italic;
  const loadText =
    getSpecimenDisplayText().trim() || CATEGORIES[state.category].presets[0].text;
  await loadFontFace(q.answer, {
    text: loadText,
    weight: state.params.weight,
    style: useItalic ? "italic" : "normal",
  });

  if (token !== loadToken) return;

  state.isLoading = false;
  specimenTextEl.style.fontFamily = `"${q.answer.family}"`;
  specimenLoadingEl.classList.add("hidden");
  specimenTextEl.classList.remove("hidden");
  renderAll();

  // 残りの問題をバックグラウンドで先読みして切り替えを快適にする
  state.questions.slice(state.currentIndex + 1).forEach((upcoming) => {
    loadFontFace(upcoming.answer, {
      text: CATEGORIES[state.category].presets[0].text,
      weight: 400,
    });
  });
}

function applyPreset(presetId) {
  const category = CATEGORIES[state.category];
  const preset = category.presets.find((p) => p.id === presetId);
  if (!preset) return;

  state.presetId = preset.id;
  state.customText = preset.text;
  customTextInput.value = preset.text;

  if (preset.id === "paragraph" && state.params.size > 30) {
    state.params.size = PARAGRAPH_AUTO_SIZE;
    state.autoShrunkForParagraph = true;
  } else if (
    preset.id !== "paragraph" &&
    state.autoShrunkForParagraph &&
    state.params.size === PARAGRAPH_AUTO_SIZE
  ) {
    state.params.size = category.defaultSize;
    state.autoShrunkForParagraph = false;
  }

  renderParams();
  renderSpecimenContent();

  const q = currentQuestion();
  if (q && !state.isLoading) {
    loadFontFace(q.answer, {
      text: preset.text,
      weight: state.params.weight,
      style: state.category === "latin" && state.params.italic ? "italic" : "normal",
    });
  }
}

function resetParams() {
  state.params = {
    size: CATEGORIES[state.category].defaultSize,
    ...DEFAULT_PARAMS,
  };
  state.autoShrunkForParagraph = false;
  renderParams();
}

function showStartScreen() {
  loadToken += 1;
  state.isLoading = false;
  state.phase = "start";
  renderAll();
}

function startNewRound() {
  const category = CATEGORIES[state.category];
  const categoryChanged = state.lastPlayedCategory !== state.category;

  if (categoryChanged || state.customText.trim().length === 0) {
    state.presetId = "pangram";
    state.customText = category.presets[0].text;
    customTextInput.value = state.customText;
    state.params = {
      size: category.defaultSize,
      ...DEFAULT_PARAMS,
    };
    state.autoShrunkForParagraph = false;
    presetTabs.setActive("pangram", { silent: true });
  }

  state.lastPlayedCategory = state.category;
  const pool = getFontsByPool(state.category, state.mode);
  state.questions = createRound(pool, { questionCount: TOTAL_QUESTIONS });
  state.currentIndex = 0;
  state.phase = "playing";

  showCurrentQuestion();
}

function selectChoice(fontId) {
  const q = currentQuestion();
  if (!q || q.selectedId !== null || state.isLoading || state.phase !== "playing") {
    return;
  }
  state.questions[state.currentIndex] = answerQuestion(q, fontId);
  renderHeaderStatus();
  renderChoices();
  renderFeedback();
}

function goNext() {
  const q = currentQuestion();
  if (!q || q.selectedId === null) return;

  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex += 1;
    showCurrentQuestion();
  } else {
    state.phase = "result";
    renderAll();
    state.questions.forEach((item) => {
      const watchText = (item.answer.watchPoints ?? [])
        .map((p) => p.glyph)
        .join("");
      loadFontFace(item.answer, {
        text: `${item.answer.previewText}${watchText}`,
        weight: 400,
      });
    });
  }
}

// UI バインディング: スタート画面
const startCategoryRadio = bindRadioGroup(startCategoriesEl, {
  itemSelector: ".option-card",
  getValue: (el) => el.dataset.category,
  onChange(categoryId) {
    if (!CATEGORIES[categoryId]) return;
    state.category = categoryId;
    renderStartScreen();
  },
});

const startModeRadio = bindRadioGroup(startModesEl, {
  itemSelector: ".option-card",
  getValue: (el) => el.dataset.mode,
  onChange(modeId) {
    if (!MODES[modeId]) return;
    state.mode = modeId;
    renderStartScreen();
  },
});

startBtn.addEventListener("click", startNewRound);
backToStartBtn.addEventListener("click", showStartScreen);
backToModesBtn.addEventListener("click", showStartScreen);
restartBtn.addEventListener("click", startNewRound);
playAgainBtn.addEventListener("click", startNewRound);

// UI バインディング: プレビュー・スライダー
const presetTabs = bindTabs(presetTabsEl, {
  tabSelector: ".view-tab",
  onChange(presetId) {
    applyPreset(presetId);
  },
});

italicToggleBtn.addEventListener("click", () => {
  if (state.category !== "latin") return;
  state.params.italic = !state.params.italic;
  renderParams();
  const q = currentQuestion();
  if (q && !state.isLoading) {
    loadFontFace(q.answer, {
      text: getSpecimenDisplayText(),
      weight: state.params.weight,
      style: state.params.italic ? "italic" : "normal",
    });
  }
});

customTextInput.addEventListener("input", () => {
  state.customText = customTextInput.value;
  const matched = CATEGORIES[state.category].presets.find(
    (p) => p.text === state.customText
  );
  state.presetId = matched ? matched.id : "";
  presetTabs.setActive(state.presetId, { silent: true });
  renderSpecimenContent();
});

sizeInput.addEventListener("input", () => {
  state.params.size = Number(sizeInput.value);
  state.autoShrunkForParagraph = false;
  renderParams();
});

weightInput.addEventListener("input", () => {
  state.params.weight = Number(weightInput.value);
  renderParams();
});

trackingInput.addEventListener("input", () => {
  state.params.tracking = Number(trackingInput.value);
  renderParams();
});

leadingInput.addEventListener("input", () => {
  state.params.leading = Number(leadingInput.value);
  renderParams();
});

resetParamsBtn.addEventListener("click", resetParams);

choicesEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-font-id]");
  if (!btn || btn.disabled) return;
  selectChoice(btn.dataset.fontId);
});

nextBtn.addEventListener("click", goNext);

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const target = e.target;
  if (
    target instanceof HTMLElement &&
    target.matches("input, textarea, select")
  ) {
    return;
  }

  if (state.phase !== "playing") return;
  const q = currentQuestion();
  if (!q) return;

  if (q.selectedId === null && !state.isLoading) {
    if (e.key >= "1" && e.key <= "4") {
      const idx = Number(e.key) - 1;
      const choice = q.choices[idx];
      if (choice) {
        e.preventDefault();
        selectChoice(choice.id);
      }
    }
    return;
  }

  if (q.selectedId !== null && e.key === "Enter") {
    if (
      target instanceof HTMLElement &&
      target.closest("a, button:not(:disabled)")
    ) {
      return;
    }
    e.preventDefault();
    goNext();
  }
});

// 初期表示はスタート画面（言語・モード選択）
renderAll();
