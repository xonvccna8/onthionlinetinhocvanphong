(function () {
  const app = document.getElementById("app");
  const STORAGE_KEY = "office_it_exam_history_v1";
  const letters = ["A", "B", "C", "D"];

  const state = {
    view: "home",
    settings: {
      shuffleQuestions: true,
      shuffleOptions: true
    },
    quiz: null,
    result: null,
    showAnswers: false,
    searchQuery: "",
    searchModule: "all"
  };

  let timerId = null;

  const iconPaths = {
    home: '<path d="m3 10 9-7 9 7"></path><path d="M5 10v10h14V10"></path><path d="M9 20v-6h6v6"></path>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"></path><path d="m3 12 9 5 9-5"></path><path d="m3 17 9 5 9-5"></path>',
    trophy: '<path d="M8 21h8"></path><path d="M12 17v4"></path><path d="M7 4h10v6a5 5 0 0 1-10 0V4Z"></path><path d="M5 6H3v2a4 4 0 0 0 4 4"></path><path d="M19 6h2v2a4 4 0 0 1-4 4"></path>',
    search: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7"></path><path d="M3 3v6h6"></path><path d="M12 7v5l3 2"></path>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"></rect><rect x="10" y="10" width="4" height="4"></rect><path d="M4 10H2"></path><path d="M4 14H2"></path><path d="M22 10h-2"></path><path d="M22 14h-2"></path><path d="M10 4V2"></path><path d="M14 4V2"></path><path d="M10 22v-2"></path><path d="M14 22v-2"></path>',
    folder: '<path d="M3 6h7l2 2h9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z"></path>',
    fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"></path><path d="M14 2v6h6"></path><path d="M8 13h8"></path><path d="M8 17h6"></path>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"></rect><path d="M3 10h18"></path><path d="M9 4v16"></path><path d="M15 4v16"></path>',
    presentation: '<path d="M4 4h16v11H4z"></path><path d="M12 15v5"></path><path d="m8 20 4-5 4 5"></path>',
    globe: '<circle cx="12" cy="12" r="10"></circle><path d="M2 12h20"></path><path d="M12 2a15 15 0 0 1 0 20"></path><path d="M12 2a15 15 0 0 0 0 20"></path>',
    clock: '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
    check: '<path d="M20 6 9 17l-5-5"></path>',
    x: '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
    print: '<path d="M6 9V2h12v7"></path><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><path d="M6 14h12v8H6z"></path>',
    rotate: '<path d="M21 12a9 9 0 1 1-3-6.7"></path><path d="M21 3v6h-6"></path>',
    play: '<path d="M8 5v14l11-7-11-7Z"></path>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"></path><circle cx="12" cy="12" r="3"></circle>',
    trash: '<path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="M19 6l-1 14H6L5 6"></path>',
    arrowLeft: '<path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path>',
    arrowRight: '<path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>'
  };

  function icon(name, size = 20) {
    return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name] || iconPaths.layers}</svg>`;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalizeText(value) {
    return String(value)
      .toLocaleLowerCase("vi-VN")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
  }

  function formatTime(seconds) {
    if (seconds === null || seconds === undefined) {
      return "Không giới hạn";
    }

    const safeSeconds = Math.max(0, seconds);
    const minutes = Math.floor(safeSeconds / 60);
    const rest = safeSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
  }

  function getModule(moduleId) {
    return window.MODULES.find((module) => module.id === Number(moduleId));
  }

  function getQuestionsByModule(moduleId) {
    return window.QUESTIONS.filter((question) => question.module === Number(moduleId));
  }

  function getHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
      return [];
    }
  }

  function saveHistory(result) {
    const historyItem = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      date: new Date().toISOString(),
      type: result.quiz.type,
      mode: result.quiz.mode,
      title: result.quiz.title,
      moduleName: result.quiz.moduleName || "",
      correct: result.correct,
      total: result.total,
      score: result.score,
      status: result.passed ? "Đạt" : "Chưa đạt"
    };

    const nextHistory = [historyItem, ...getHistory()].slice(0, 80);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
  }

  function clearTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startTimer() {
    clearTimer();
    if (!state.quiz || state.quiz.durationSeconds === null) {
      return;
    }

    timerId = setInterval(() => {
      if (!state.quiz) {
        clearTimer();
        return;
      }

      state.quiz.remaining -= 1;
      updateTimerDisplay();

      if (state.quiz.remaining <= 0) {
        finishQuiz(true);
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const timer = document.querySelector("[data-timer]");
    if (!timer || !state.quiz) {
      return;
    }

    timer.textContent = formatTime(state.quiz.remaining);
    timer.classList.toggle("danger", state.quiz.remaining !== null && state.quiz.remaining <= 300);
  }

  function prepareQuestion(question, shuffleOptions) {
    const displayOptions = Object.entries(question.options).map(([sourceKey, text]) => ({
      sourceKey,
      text,
      isCorrect: sourceKey === question.correctAnswer
    }));

    return {
      ...question,
      displayOptions: (shuffleOptions ? shuffle(displayOptions) : displayOptions).map((option, index) => ({
        ...option,
        label: letters[index]
      }))
    };
  }

  function startQuiz({ questions, title, type, mode, moduleId, moduleName, durationSeconds, shuffleOptions }) {
    const preparedQuestions = questions.map((question) => prepareQuestion(question, shuffleOptions));

    state.quiz = {
      id: `${Date.now()}`,
      title,
      type,
      mode,
      moduleId,
      moduleName,
      questions: preparedQuestions,
      currentIndex: 0,
      answers: {},
      startedAt: new Date().toISOString(),
      durationSeconds,
      remaining: durationSeconds,
      shuffleOptions,
      finished: false
    };

    state.result = null;
    state.showAnswers = false;
    state.view = "quiz";
    render();
  }

  function startModuleQuiz(moduleId, mode) {
    const moduleInfo = getModule(moduleId);
    const questions = getQuestionsByModule(moduleId);
    const selectedQuestions = state.settings.shuffleQuestions
      ? shuffle(questions).slice(0, window.EXAM_CONFIG.moduleQuestionCount)
      : questions.slice(0, window.EXAM_CONFIG.moduleQuestionCount);

    startQuiz({
      questions: selectedQuestions,
      title: `${mode === "practice" ? "Luyện tập" : "Thi chuyên đề"} - Module ${moduleId}: ${moduleInfo.name}`,
      type: "module",
      mode,
      moduleId,
      moduleName: moduleInfo.name,
      durationSeconds: mode === "practice" ? null : window.EXAM_CONFIG.moduleMinutes * 60,
      shuffleOptions: state.settings.shuffleOptions
    });
  }

  function startFinalQuiz() {
    const selectedQuestions = Object.entries(window.EXAM_CONFIG.finalDistribution).flatMap(([moduleId, count]) => {
      return shuffle(getQuestionsByModule(moduleId)).slice(0, Number(count));
    });

    startQuiz({
      questions: shuffle(selectedQuestions).slice(0, window.EXAM_CONFIG.finalQuestionCount),
      title: "Thi tổng hợp giống đề thi thật",
      type: "final",
      mode: "exam",
      durationSeconds: window.EXAM_CONFIG.finalMinutes * 60,
      shuffleOptions: true
    });
  }

  function finishQuiz(autoSubmit) {
    if (!state.quiz || state.quiz.finished) {
      return;
    }

    if (!autoSubmit && !window.confirm("Bạn có chắc chắn muốn nộp bài không?")) {
      return;
    }

    state.quiz.finished = true;
    clearTimer();
    state.result = buildResult(state.quiz);
    saveHistory(state.result);
    state.quiz = null;
    state.view = "result";
    state.showAnswers = false;
    render();
  }

  function buildResult(quiz) {
    const details = quiz.questions.map((question, index) => {
      const selectedSourceKey = quiz.answers[question.id] || "";
      const selectedOption = question.displayOptions.find((option) => option.sourceKey === selectedSourceKey);
      const correctOption = question.displayOptions.find((option) => option.sourceKey === question.correctAnswer);
      const isUnanswered = !selectedSourceKey;
      const isCorrect = selectedSourceKey === question.correctAnswer;

      return {
        index: index + 1,
        question,
        selectedSourceKey,
        selectedLabel: selectedOption ? selectedOption.label : "",
        selectedText: selectedOption ? selectedOption.text : "",
        correctLabel: correctOption ? correctOption.label : "",
        correctText: correctOption ? correctOption.text : "",
        isUnanswered,
        isCorrect
      };
    });

    const total = details.length;
    const correct = details.filter((item) => item.isCorrect).length;
    const unanswered = details.filter((item) => item.isUnanswered).length;
    const wrong = total - correct - unanswered;
    const score = Number(((correct / total) * 10).toFixed(2));
    const percent = Number(((correct / total) * 100).toFixed(2));

    return {
      quiz: { ...quiz, answers: { ...quiz.answers } },
      total,
      correct,
      wrong,
      unanswered,
      score,
      percent,
      passed: score >= window.EXAM_CONFIG.passingScore,
      details,
      moduleStats: buildModuleStats(details)
    };
  }

  function buildModuleStats(details) {
    return window.MODULES.map((module) => {
      const moduleItems = details.filter((item) => item.question.module === module.id);
      if (!moduleItems.length) {
        return null;
      }

      const correct = moduleItems.filter((item) => item.isCorrect).length;
      const total = moduleItems.length;
      const percent = Number(((correct / total) * 100).toFixed(2));

      return {
        module,
        correct,
        total,
        percent,
        needsReview: percent < 60
      };
    }).filter(Boolean);
  }

  function restartSameQuiz() {
    if (!state.result) {
      return;
    }

    const oldQuiz = state.result.quiz;
    state.quiz = {
      ...oldQuiz,
      id: `${Date.now()}`,
      answers: {},
      currentIndex: 0,
      remaining: oldQuiz.durationSeconds,
      startedAt: new Date().toISOString(),
      finished: false
    };
    state.result = null;
    state.showAnswers = false;
    state.view = "quiz";
    render();
  }

  function startNewFromResult() {
    if (!state.result) {
      return;
    }

    const { quiz } = state.result;
    if (quiz.type === "final") {
      startFinalQuiz();
      return;
    }

    startModuleQuiz(quiz.moduleId, quiz.mode);
  }

  function goToView(view) {
    if (state.quiz && view !== "quiz") {
      const shouldLeave = window.confirm("Bạn đang làm bài. Rời trang sẽ hủy bài hiện tại. Tiếp tục?");
      if (!shouldLeave) {
        return;
      }
      state.quiz = null;
    }

    clearTimer();
    state.view = view;
    if (view !== "result") {
      state.result = null;
      state.showAnswers = false;
    }
    render();
  }

  function renderHeader() {
    const navItems = [
      ["home", "Trang chủ", "home"],
      ["modules", "Chuyên đề", "layers"],
      ["final", "Tổng hợp", "trophy"],
      ["search", "Tìm kiếm", "search"],
      ["history", "Lịch sử", "history"]
    ];

    return `
      <header class="site-header">
        <div class="header-inner">
          <button class="brand" type="button" data-view="home" aria-label="Về trang chủ">
            <span class="brand-mark">${icon("cpu", 22)}</span>
            <span>
              <span class="brand-title">ÔN THI TIN HỌC VĂN PHÒNG</span>
              <span class="brand-subtitle">Chứng chỉ ứng dụng CNTT cơ bản</span>
            </span>
          </button>
          <nav class="main-nav" aria-label="Điều hướng chính">
            ${navItems.map(([view, label, iconName]) => `
              <button class="nav-button ${state.view === view ? "active" : ""}" type="button" data-view="${view}">
                ${icon(iconName, 18)}
                <span>${label}</span>
              </button>
            `).join("")}
          </nav>
        </div>
      </header>
    `;
  }

  function renderHome() {
    return `
      <main class="page">
        <section class="hero">
          <div class="hero-copy">
            <p class="eyebrow">${icon("check", 18)} 6 module, ${window.QUESTIONS.length} câu hỏi local</p>
            <h1>ÔN THI TIN HỌC VĂN PHÒNG CƠ BẢN</h1>
            <p>Website ôn thi trắc nghiệm Tin học văn phòng cơ bản theo 6 module, có chế độ chuyên đề, thi tổng hợp, luyện tập nhanh và lưu lịch sử làm bài trên máy.</p>
            <div class="hero-actions">
              <button class="button primary" type="button" data-view="modules">${icon("layers")}Ôn thi theo chuyên đề</button>
              <button class="button success" type="button" data-action="start-final">${icon("trophy")}Thi tổng hợp giống đề thi thật</button>
            </div>
          </div>
          <aside class="hero-panel">
            <div class="summary-strip">
              <div class="stat-card"><span class="stat-icon">${icon("fileText", 18)}</span><strong>${window.QUESTIONS.length}</strong><span>Tổng số câu hỏi</span></div>
              <div class="stat-card"><span class="stat-icon">${icon("layers", 18)}</span><strong>${window.MODULES.length}</strong><span>Số module</span></div>
              <div class="stat-card"><span class="stat-icon">${icon("table", 18)}</span><strong>${Math.round(window.QUESTIONS.length / window.MODULES.length)}</strong><span>Câu mỗi module</span></div>
              <div class="stat-card"><span class="stat-icon">${icon("clock", 18)}</span><strong>${window.EXAM_CONFIG.moduleQuestionCount}</strong><span>Câu mỗi đề chuyên đề</span></div>
            </div>
            <div class="quick-panel">
              <h2>Đề tổng hợp ${window.EXAM_CONFIG.finalMinutes} phút</h2>
              <p>${window.EXAM_CONFIG.finalQuestionCount} câu ngẫu nhiên theo phân bổ đều từ 6 module, tự đảo câu hỏi và đáp án, tự nộp khi hết giờ.</p>
              <button class="button warning" type="button" data-view="final">${icon("play")}Mở trang thi tổng hợp</button>
            </div>
          </aside>
        </section>

        <section>
          <div class="section-head">
            <div>
              <h2>Phần 1: Thi theo chuyên đề</h2>
              <p>Chọn module để làm bài ${window.EXAM_CONFIG.moduleQuestionCount} câu trong ${window.EXAM_CONFIG.moduleMinutes} phút hoặc luyện tập không giới hạn thời gian.</p>
            </div>
            <button class="button ghost" type="button" data-view="modules">${icon("arrowRight")}Xem tất cả module</button>
          </div>
          <div class="module-grid">
            ${renderModuleCards()}
          </div>
        </section>
      </main>
    `;
  }

  function renderModuleCards() {
    return window.MODULES.map((module) => `
      <article class="module-card">
        <div class="module-top">
          <div>
            <span class="pill">Module ${module.id}</span>
            <h3>${escapeHtml(module.name)}</h3>
          </div>
          <span class="icon-box">${icon(module.icon, 24)}</span>
        </div>
        <p>${escapeHtml(module.description)}</p>
        <div class="module-meta">
          <span class="pill">${getQuestionsByModule(module.id).length} câu ngân hàng</span>
          <span class="pill">Đề ${window.EXAM_CONFIG.moduleQuestionCount} câu</span>
          <span class="pill">${window.EXAM_CONFIG.moduleMinutes} phút</span>
        </div>
        <div class="module-actions">
          <button class="button primary" type="button" data-action="start-module" data-module="${module.id}" data-mode="exam">${icon("play", 18)}Làm bài</button>
          <button class="button" type="button" data-action="start-module" data-module="${module.id}" data-mode="practice">${icon("eye", 18)}Luyện tập</button>
        </div>
      </article>
    `).join("");
  }

  function renderModules() {
    return `
      <main class="page">
        <section class="page-title">
          <p class="eyebrow">${icon("layers", 18)} Phần 1</p>
          <h1>Thi theo chuyên đề</h1>
          <p>Mỗi module có ${Math.round(window.QUESTIONS.length / window.MODULES.length)} câu trong ngân hàng; mỗi lượt chuyên đề lấy ${window.EXAM_CONFIG.moduleQuestionCount} câu, thời gian làm bài là ${window.EXAM_CONFIG.moduleMinutes} phút. Chế độ luyện tập sẽ hiện phản hồi ngay sau khi chọn đáp án.</p>
        </section>
        <section class="settings-panel">
          <div>
            <strong>Tùy chọn tạo đề</strong>
            <p style="margin: 6px 0 0; color: var(--muted);">Áp dụng cho bài chuyên đề và luyện tập.</p>
          </div>
          <div class="toggle-row">
            <label class="toggle">
              <input type="checkbox" data-setting="shuffleQuestions" ${state.settings.shuffleQuestions ? "checked" : ""}>
              Đảo câu hỏi
            </label>
            <label class="toggle">
              <input type="checkbox" data-setting="shuffleOptions" ${state.settings.shuffleOptions ? "checked" : ""}>
              Đảo đáp án
            </label>
          </div>
        </section>
        <section class="module-grid">
          ${renderModuleCards()}
        </section>
      </main>
    `;
  }

  function renderFinalSetup() {
    const distributionTotal = Object.values(window.EXAM_CONFIG.finalDistribution).reduce((total, value) => total + value, 0);

    return `
      <main class="page">
        <section class="page-title">
          <p class="eyebrow">${icon("trophy", 18)} Phần 2</p>
          <h1>Thi tổng hợp giống đề thi thật</h1>
          <p>Đề gồm ${window.EXAM_CONFIG.finalQuestionCount} câu ngẫu nhiên từ toàn bộ ngân hàng câu hỏi, thời gian ${window.EXAM_CONFIG.finalMinutes} phút, tự động chấm điểm và lưu lịch sử.</p>
        </section>
        <section class="final-layout">
          <div class="panel">
            <h2>Phân bổ câu hỏi</h2>
            <div class="distribution-list">
              ${Object.entries(window.EXAM_CONFIG.finalDistribution).map(([moduleId, count]) => {
                const module = getModule(moduleId);
                const width = Math.round((count / distributionTotal) * 100);
                return `
                  <div class="distribution-item">
                    <strong>Module ${moduleId}</strong>
                    <div class="bar" aria-hidden="true"><span style="width: ${width}%"></span></div>
                    <span>${count} câu</span>
                  </div>
                  <p style="margin: -4px 0 4px 0; color: var(--muted);">${escapeHtml(module.shortName)}</p>
                `;
              }).join("")}
            </div>
          </div>
          <aside class="panel">
            <h2>Thông số đề</h2>
            <div class="summary-strip" style="margin-top: 16px;">
              <div class="mini-stat"><strong>${window.EXAM_CONFIG.finalQuestionCount}</strong><span>Câu hỏi</span></div>
              <div class="mini-stat"><strong>${window.EXAM_CONFIG.finalMinutes}</strong><span>Phút</span></div>
              <div class="mini-stat"><strong>6</strong><span>Module</span></div>
              <div class="mini-stat"><strong>${window.EXAM_CONFIG.passingScore}</strong><span>Điểm đạt</span></div>
            </div>
            <div class="section-actions">
              <button class="button primary" type="button" data-action="start-final">${icon("play")}Bắt đầu thi</button>
            </div>
          </aside>
        </section>
      </main>
    `;
  }

  function renderQuiz() {
    const quiz = state.quiz;
    const currentQuestion = quiz.questions[quiz.currentIndex];
    const selectedSourceKey = quiz.answers[currentQuestion.id] || "";
    const answeredCount = Object.keys(quiz.answers).length;
    const progress = Math.round((answeredCount / quiz.questions.length) * 100);

    return `
      <div class="quiz-toolbar">
        <div class="quiz-toolbar-inner">
          <div class="quiz-title">
            <h1>${escapeHtml(quiz.title)}</h1>
            <span>Câu ${quiz.currentIndex + 1}/${quiz.questions.length} · Đã làm ${answeredCount}/${quiz.questions.length}</span>
            <div class="progress-shell" aria-label="Tiến độ làm bài"><span style="width: ${progress}%"></span></div>
          </div>
          <div class="timer ${quiz.remaining !== null && quiz.remaining <= 300 ? "danger" : ""}" data-timer>${formatTime(quiz.remaining)}</div>
          <button class="button danger" type="button" data-action="submit-quiz">${icon("check")}Nộp bài</button>
        </div>
      </div>
      <main class="page quiz-page">
        <section class="quiz-layout">
          <article class="question-panel">
            <div class="question-kicker">
              <span>${escapeHtml(currentQuestion.id)} · ${escapeHtml(currentQuestion.moduleName)}</span>
              <span>${quiz.mode === "practice" ? "Luyện tập" : "Thi thử"}</span>
            </div>
            <h2 class="question-text">${escapeHtml(currentQuestion.question)}</h2>
            <div class="option-list">
              ${currentQuestion.displayOptions.map((option) => renderOptionButton(option, currentQuestion, selectedSourceKey, quiz.mode)).join("")}
            </div>
            ${renderPracticeFeedback(currentQuestion, selectedSourceKey, quiz.mode)}
            <div class="quiz-actions">
              <button class="button" type="button" data-action="prev-question" ${quiz.currentIndex === 0 ? "disabled" : ""}>${icon("arrowLeft")}Câu trước</button>
              <button class="button primary" type="button" data-action="next-question" ${quiz.currentIndex === quiz.questions.length - 1 ? "disabled" : ""}>Câu tiếp${icon("arrowRight")}</button>
            </div>
          </article>
          <aside class="navigator-panel">
            <h2>Bảng câu hỏi</h2>
            <div class="question-grid">
              ${quiz.questions.map((question, index) => {
                const isAnswered = Boolean(quiz.answers[question.id]);
                return `
                  <button class="question-dot ${isAnswered ? "answered" : ""} ${index === quiz.currentIndex ? "current" : ""}" type="button" data-action="goto-question" data-index="${index}">
                    ${index + 1}
                  </button>
                `;
              }).join("")}
            </div>
            <div class="legend">
              <span><i></i>Câu chưa làm</span>
              <span><i class="done"></i>Câu đã làm</span>
              <span><i class="active"></i>Câu hiện tại</span>
            </div>
          </aside>
        </section>
      </main>
    `;
  }

  function renderOptionButton(option, question, selectedSourceKey, mode) {
    const isSelected = option.sourceKey === selectedSourceKey;
    const shouldReveal = mode === "practice" && selectedSourceKey;
    const isCorrect = option.sourceKey === question.correctAnswer;
    const classes = ["option-button"];

    if (isSelected) {
      classes.push("selected");
    }

    if (shouldReveal && isCorrect) {
      classes.push("correct");
    }

    if (shouldReveal && isSelected && !isCorrect) {
      classes.push("wrong");
    }

    return `
      <button class="${classes.join(" ")}" type="button" data-action="select-option" data-question="${escapeHtml(question.id)}" data-source="${escapeHtml(option.sourceKey)}">
        <span class="option-label">${option.label}</span>
        <span>${escapeHtml(option.text)}</span>
      </button>
    `;
  }

  function renderPracticeFeedback(question, selectedSourceKey, mode) {
    if (mode !== "practice" || !selectedSourceKey) {
      return "";
    }

    const isCorrect = selectedSourceKey === question.correctAnswer;
    const correctOption = question.displayOptions.find((option) => option.sourceKey === question.correctAnswer);

    return `
      <div class="feedback ${isCorrect ? "correct" : "wrong"}">
        <strong>${isCorrect ? "Đúng" : "Chưa đúng"}.</strong>
        Đáp án đúng: ${correctOption.label}. ${escapeHtml(correctOption.text)}
        <br>${escapeHtml(question.explanation)}
      </div>
    `;
  }

  function renderResult() {
    const result = state.result;
    if (!result) {
      return renderHome();
    }

    return `
      <main class="page">
        <section class="page-title">
          <p class="eyebrow">${icon(result.passed ? "check" : "x", 18)} Kết quả</p>
          <h1>${escapeHtml(result.quiz.title)}</h1>
          <p>Hoàn thành lúc ${new Date().toLocaleString("vi-VN")}. Kết quả đã được lưu trong lịch sử làm bài.</p>
        </section>

        <section class="result-hero">
          <div class="score-block">
            <strong>${result.score}</strong>
            <span>Điểm theo thang 10</span>
            <span class="status-badge ${result.passed ? "pass" : "fail"}">${result.passed ? "Đạt" : "Chưa đạt"}</span>
          </div>
          <div class="result-grid">
            <div class="mini-stat"><strong>${result.total}</strong><span>Tổng số câu</span></div>
            <div class="mini-stat"><strong>${result.correct}</strong><span>Câu đúng</span></div>
            <div class="mini-stat"><strong>${result.wrong}</strong><span>Câu sai</span></div>
            <div class="mini-stat"><strong>${result.unanswered}</strong><span>Chưa trả lời</span></div>
          </div>
        </section>

        <div class="result-actions">
          <button class="button primary" type="button" data-action="retry-same">${icon("rotate")}Làm lại đề này</button>
          <button class="button success" type="button" data-action="new-exam">${icon("play")}Làm đề mới</button>
          <button class="button" type="button" data-view="home">${icon("home")}Quay về trang chủ</button>
          <button class="button" type="button" data-action="toggle-answers">${icon("eye")}${state.showAnswers ? "Ẩn đáp án chi tiết" : "Xem đáp án chi tiết"}</button>
          <button class="button" type="button" data-action="print-result">${icon("print")}In kết quả</button>
        </div>

        ${renderModuleStats(result)}
        ${state.showAnswers ? renderAnswerReview(result) : ""}
      </main>
    `;
  }

  function renderModuleStats(result) {
    if (!result.moduleStats.length) {
      return "";
    }

    return `
      <section class="panel" style="margin-top: 20px;">
        <h2>Thống kê theo module</h2>
        <div class="module-stat-grid">
          ${result.moduleStats.map((item) => `
            <article class="module-stat ${item.needsReview ? "warn" : ""}">
              <strong>Module ${item.module.id}: ${escapeHtml(item.module.shortName)}</strong>
              <div class="bar" aria-hidden="true"><span style="width: ${item.percent}%"></span></div>
              <p style="margin: 10px 0 0; color: var(--muted);">${item.correct}/${item.total} câu đúng · ${item.percent}%${item.needsReview ? " · Cần ôn lại" : ""}</p>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderAnswerReview(result) {
    return `
      <section style="margin-top: 20px;">
        <div class="section-head">
          <div>
            <h2>Đáp án chi tiết</h2>
            <p>Xem câu hỏi, đáp án đã chọn, đáp án đúng và giải thích ngắn.</p>
          </div>
        </div>
        <div class="review-list">
          ${result.details.map((item) => {
            const status = item.isCorrect ? "correct" : item.isUnanswered ? "unanswered" : "wrong";
            return `
              <article class="review-item ${status}">
                <h3>Câu ${item.index}. ${escapeHtml(item.question.question)}</h3>
                <div class="answer-lines">
                  <span><strong>Bạn chọn:</strong> ${item.selectedLabel ? `${item.selectedLabel}. ${escapeHtml(item.selectedText)}` : "Chưa trả lời"}</span>
                  <span><strong>Đáp án đúng:</strong> ${item.correctLabel}. ${escapeHtml(item.correctText)}</span>
                  <span><strong>Trạng thái:</strong> ${item.isCorrect ? "Đúng" : item.isUnanswered ? "Chưa trả lời" : "Sai"}</span>
                  <span><strong>Giải thích:</strong> ${escapeHtml(item.question.explanation)}</span>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  function renderHistory() {
    const history = getHistory();

    return `
      <main class="page">
        <section class="page-title">
          <p class="eyebrow">${icon("history", 18)} LocalStorage</p>
          <h1>Lịch sử làm bài</h1>
          <p>Mỗi lần nộp bài, hệ thống lưu ngày giờ, loại bài, số câu đúng, điểm và kết luận ngay trên trình duyệt của máy đang dùng.</p>
        </section>
        <div class="section-actions">
          <button class="button danger" type="button" data-action="clear-history" ${history.length ? "" : "disabled"}>${icon("trash")}Xóa lịch sử</button>
        </div>
        ${history.length ? renderHistoryTable(history) : '<div class="empty-state">Chưa có lịch sử làm bài.</div>'}
      </main>
    `;
  }

  function renderHistoryTable(history) {
    return `
      <div class="table-wrap" style="margin-top: 16px;">
        <table>
          <thead>
            <tr>
              <th>Ngày giờ</th>
              <th>Loại bài</th>
              <th>Tên bài</th>
              <th>Kết quả</th>
              <th>Điểm</th>
              <th>Kết luận</th>
            </tr>
          </thead>
          <tbody>
            ${history.map((item) => `
              <tr>
                <td>${new Date(item.date).toLocaleString("vi-VN")}</td>
                <td>${item.type === "final" ? "Tổng hợp" : item.mode === "practice" ? "Luyện tập" : "Chuyên đề"}</td>
                <td>${escapeHtml(item.moduleName || item.title)}</td>
                <td>${item.correct}/${item.total}</td>
                <td>${item.score}</td>
                <td><span class="status-badge ${item.status === "Đạt" ? "pass" : "fail"}">${item.status}</span></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderSearch() {
    const results = filterQuestions();

    return `
      <main class="page">
        <section class="page-title">
          <p class="eyebrow">${icon("search", 18)} Tra cứu</p>
          <h1>Tìm kiếm câu hỏi</h1>
          <p>Tìm theo từ khóa và lọc theo module để ôn nhanh trước khi làm bài.</p>
        </section>
        <section class="search-bar">
          <input class="input" type="search" placeholder="Nhập từ khóa câu hỏi, đáp án hoặc giải thích..." value="${escapeHtml(state.searchQuery)}" data-search-input>
          <select class="select" data-search-module>
            <option value="all" ${state.searchModule === "all" ? "selected" : ""}>Tất cả module</option>
            ${window.MODULES.map((module) => `<option value="${module.id}" ${String(state.searchModule) === String(module.id) ? "selected" : ""}>Module ${module.id}: ${escapeHtml(module.shortName)}</option>`).join("")}
          </select>
        </section>
        <section class="search-results">
          ${results.length ? results.slice(0, 80).map(renderQuestionCard).join("") : '<div class="empty-state">Không tìm thấy câu hỏi phù hợp.</div>'}
        </section>
      </main>
    `;
  }

  function filterQuestions() {
    const query = normalizeText(state.searchQuery.trim());
    return window.QUESTIONS.filter((question) => {
      const moduleMatched = state.searchModule === "all" || String(question.module) === String(state.searchModule);
      if (!moduleMatched) {
        return false;
      }

      if (!query) {
        return true;
      }

      const combinedText = [
        question.id,
        question.moduleName,
        question.question,
        ...Object.values(question.options),
        question.explanation
      ].join(" ");

      return normalizeText(combinedText).includes(query);
    });
  }

  function renderQuestionCard(question) {
    return `
      <article class="question-card">
        <span class="pill">${escapeHtml(question.id)} · Module ${question.module}</span>
        <h3>${escapeHtml(question.question)}</h3>
        <ul>
          ${Object.entries(question.options).map(([letter, text]) => `<li><strong>${letter}.</strong> ${escapeHtml(text)}</li>`).join("")}
        </ul>
        <p style="margin: 0; color: var(--muted);"><strong>Đáp án đúng:</strong> ${question.correctAnswer}. ${escapeHtml(question.options[question.correctAnswer])}</p>
        <p style="margin: 8px 0 0; color: var(--muted);"><strong>Giải thích:</strong> ${escapeHtml(question.explanation)}</p>
      </article>
    `;
  }

  function render() {
    clearTimer();

    const viewMap = {
      home: renderHome,
      modules: renderModules,
      final: renderFinalSetup,
      quiz: renderQuiz,
      result: renderResult,
      history: renderHistory,
      search: renderSearch
    };

    const renderView = viewMap[state.view] || renderHome;
    app.innerHTML = `<div class="app-shell">${renderHeader()}${renderView()}</div>`;

    if (state.view === "quiz") {
      startTimer();
    }
  }

  function handleClick(event) {
    const viewButton = event.target.closest("[data-view]");
    if (viewButton) {
      goToView(viewButton.dataset.view);
      return;
    }

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) {
      return;
    }

    const action = actionButton.dataset.action;

    if (action === "start-module") {
      startModuleQuiz(Number(actionButton.dataset.module), actionButton.dataset.mode);
    }

    if (action === "start-final") {
      startFinalQuiz();
    }

    if (action === "select-option" && state.quiz) {
      state.quiz.answers[actionButton.dataset.question] = actionButton.dataset.source;
      render();
    }

    if (action === "prev-question" && state.quiz) {
      state.quiz.currentIndex = Math.max(0, state.quiz.currentIndex - 1);
      render();
    }

    if (action === "next-question" && state.quiz) {
      state.quiz.currentIndex = Math.min(state.quiz.questions.length - 1, state.quiz.currentIndex + 1);
      render();
    }

    if (action === "goto-question" && state.quiz) {
      state.quiz.currentIndex = Number(actionButton.dataset.index);
      render();
    }

    if (action === "submit-quiz") {
      finishQuiz(false);
    }

    if (action === "retry-same") {
      restartSameQuiz();
    }

    if (action === "new-exam") {
      startNewFromResult();
    }

    if (action === "toggle-answers") {
      state.showAnswers = !state.showAnswers;
      render();
    }

    if (action === "print-result") {
      window.print();
    }

    if (action === "clear-history" && window.confirm("Bạn có chắc chắn muốn xóa toàn bộ lịch sử làm bài không?")) {
      localStorage.removeItem(STORAGE_KEY);
      render();
    }
  }

  function handleChange(event) {
    const settingInput = event.target.closest("[data-setting]");
    if (settingInput) {
      state.settings[settingInput.dataset.setting] = settingInput.checked;
      render();
      return;
    }

    const searchModule = event.target.closest("[data-search-module]");
    if (searchModule) {
      state.searchModule = searchModule.value;
      render();
    }
  }

  function handleInput(event) {
    const searchInput = event.target.closest("[data-search-input]");
    if (!searchInput) {
      return;
    }

    state.searchQuery = searchInput.value;
    render();
    const nextInput = document.querySelector("[data-search-input]");
    if (nextInput) {
      nextInput.focus();
      nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
    }
  }

  window.addEventListener("beforeunload", (event) => {
    if (state.quiz && !state.quiz.finished) {
      event.preventDefault();
      event.returnValue = "";
    }
  });

  app.addEventListener("click", handleClick);
  app.addEventListener("change", handleChange);
  app.addEventListener("input", handleInput);

  render();
})();
