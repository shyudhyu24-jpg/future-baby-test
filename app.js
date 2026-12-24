/* ============================================================
 * 看看你会生一个什么样的小孩 · 主逻辑 / 海报渲染 / 可选AI接口
 * ============================================================ */

(function () {
  const { FAMILIES, AXES, QUESTIONS, PROFILES, getAvatarSrc, renderAvatarHTML, renderAvatarSVG } = window.BABY_DATA;

  const AI_STORAGE_KEY = "future_baby_ai_config_v1";
  const PREVIEW_CODES = ["SWHF", "QWHF", "SWCP", "QLCP"];

  const state = {
    view: "landing",
    parentA: "",
    parentB: "",
    genderPref: "random", // random | girl | boy
    currentQ: 0,
    answers: new Array(QUESTIONS.length).fill(null), // 存每个题选中的 option index
    result: null, // 当前结果对象
    previewIdx: 0,
    aiConfig: loadAiConfig(),
    posterDataUrl: "",
    isAdvancing: false
  };

  // DOM 缓存
  const el = {
    views: {
      landing: document.getElementById("viewLanding"),
      quiz: document.getElementById("viewQuiz"),
      analyzing: document.getElementById("viewAnalyzing"),
      result: document.getElementById("viewResult")
    },
    btnHome: document.getElementById("btnHome"),
    btnOpenDex: document.getElementById("btnOpenDex"),
    btnOpenAiModal: document.getElementById("btnOpenAiModal"),
    aiStatusDot: document.getElementById("aiStatusDot"),

    // Landing
    inputParentA: document.getElementById("inputParentA"),
    inputParentB: document.getElementById("inputParentB"),
    segBtns: document.querySelectorAll(".seg-btn"),
    btnStart: document.getElementById("btnStart"),
    btnQuickDemo: document.getElementById("btnQuickDemo"),
    previewCard: document.getElementById("previewCard"),
    previewCode: document.getElementById("previewCode"),
    previewAvatar: document.getElementById("previewAvatar"),
    previewTitle: document.getElementById("previewTitle"),
    previewQuote: document.getElementById("previewQuote"),
    previewTags: document.getElementById("previewTags"),
    previewSwitcher: document.getElementById("previewSwitcher"),

    // Quiz
    quizStepText: document.getElementById("quizStepText"),
    quizDimBadge: document.getElementById("quizDimBadge"),
    quizProgressFill: document.getElementById("quizProgressFill"),
    geneCapsules: document.getElementById("geneCapsules"),
    questionScene: document.getElementById("questionScene"),
    questionTitle: document.getElementById("questionTitle"),
    optionsList: document.getElementById("optionsList"),
    btnPrevQuestion: document.getElementById("btnPrevQuestion"),

    // Analyzing
    analyzingTitle: document.getElementById("analyzingTitle"),
    analyzingSub: document.getElementById("analyzingSub"),
    analyzingCode: document.getElementById("analyzingCode"),

    // Result
    resultCertificate: document.getElementById("resultCertificate"),
    resSerial: document.getElementById("resSerial"),
    resOwner: document.getElementById("resOwner"),
    resRarity: document.getElementById("resRarity"),
    resAvatar: document.getElementById("resAvatar"),
    resFamilyStamp: document.getElementById("resFamilyStamp"),
    resCode: document.getElementById("resCode"),
    resGenderPill: document.getElementById("resGenderPill"),
    resTitle: document.getElementById("resTitle"),
    resOneLiner: document.getElementById("resOneLiner"),
    resTags: document.getElementById("resTags"),
    resBars: document.getElementById("resBars"),
    resPersonality: document.getElementById("resPersonality"),
    resAppearance: document.getElementById("resAppearance"),
    resScene5: document.getElementById("resScene5"),
    resCareers: document.getElementById("resCareers"),
    resTalent: document.getElementById("resTalent"),
    resParenting: document.getElementById("resParenting"),
    resChemistry: document.getElementById("resChemistry"),
    aiSourceTag: document.getElementById("aiSourceTag"),
    btnRerunAi: document.getElementById("btnRerunAi"),
    resNicknames: document.getElementById("resNicknames"),
    resFutureLetter: document.getElementById("resFutureLetter"),
    aiExtraBlock: document.getElementById("aiExtraBlock"),
    aiExtraText: document.getElementById("aiExtraText"),
    aiErrorNote: document.getElementById("aiErrorNote"),
    btnDownloadPoster: document.getElementById("btnDownloadPoster"),
    btnCopyText: document.getElementById("btnCopyText"),
    btnResultDex: document.getElementById("btnResultDex"),
    btnRetake: document.getElementById("btnRetake"),

    // Modals
    modalDex: document.getElementById("modalDex"),
    dexFilters: document.getElementById("dexFilters"),
    dexGrid: document.getElementById("dexGrid"),
    modalAi: document.getElementById("modalAi"),
    aiEnabled: document.getElementById("aiEnabled"),
    aiEndpoint: document.getElementById("aiEndpoint"),
    aiModel: document.getElementById("aiModel"),
    aiKey: document.getElementById("aiKey"),
    btnSaveAi: document.getElementById("btnSaveAi"),
    btnClearAi: document.getElementById("btnClearAi"),
    modalPoster: document.getElementById("modalPoster"),
    posterPreviewImg: document.getElementById("posterPreviewImg"),
    btnConfirmDownload: document.getElementById("btnConfirmDownload"),

    toast: document.getElementById("toast")
  };

  /* -------------------- 初始化 -------------------- */
  function init() {
    initPreviewSwitcher();
    renderPreview(0);
    renderDex("all");
    syncAiStatusUi();
    bindEvents();
  }

  function bindEvents() {
    el.btnHome.addEventListener("click", () => switchView("landing"));
    el.btnOpenDex.addEventListener("click", () => openModal(el.modalDex));
    el.btnResultDex.addEventListener("click", () => openModal(el.modalDex));
    el.btnOpenAiModal.addEventListener("click", openAiModal);

    // 性别盲盒切换
    el.segBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        el.segBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.genderPref = btn.dataset.gender;
      });
    });

    // 开始测试
    el.btnStart.addEventListener("click", startQuiz);

    // 直接看示例
    el.btnQuickDemo.addEventListener("click", () => {
      captureSetupInputs();
      const demoCode = PREVIEW_CODES[state.previewIdx];
      showDirectProfile(demoCode, true);
    });

    // 上一题
    el.btnPrevQuestion.addEventListener("click", () => {
      if (state.currentQ > 0) {
        state.currentQ -= 1;
        renderQuestion();
      } else {
        switchView("landing");
      }
    });

    // 键盘事件：Escape 关弹窗 + 答题快捷选选项
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        [el.modalDex, el.modalAi, el.modalPoster].forEach((m) => closeModal(m));
        return;
      }
      if (state.view !== "quiz") return;
      if (!el.modalDex.classList.contains("hidden") || !el.modalAi.classList.contains("hidden")) return;
      const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      const idx = keyMap[e.key.toLowerCase()];
      if (idx !== undefined) {
        selectOption(idx);
      } else if (e.key === "Backspace" && state.currentQ > 0) {
        state.currentQ -= 1;
        renderQuestion();
      }
    });

    // 结果页操作
    el.btnRetake.addEventListener("click", () => {
      switchView("landing");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    el.btnCopyText.addEventListener("click", copyResultText);
    el.btnDownloadPoster.addEventListener("click", openPosterModal);
    el.btnConfirmDownload.addEventListener("click", downloadPosterFile);
    el.btnRerunAi.addEventListener("click", handleManualAiGenerate);

    // 图鉴筛选
    el.dexFilters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-chip");
      if (!btn) return;
      el.dexFilters.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      renderDex(btn.dataset.family);
    });

    // AI 设置弹窗
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const presets = {
          deepseek: {
            endpoint: "https://api.deepseek.com/v1/chat/completions",
            model: "deepseek-chat"
          },
          qwen: {
            endpoint: "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions",
            model: "qwen-plus"
          },
          openai: {
            endpoint: "https://api.openai.com/v1/chat/completions",
            model: "gpt-4o-mini"
          }
        };
        const p = presets[btn.dataset.preset];
        if (p) {
          el.aiEndpoint.value = p.endpoint;
          el.aiModel.value = p.model;
          el.aiEnabled.checked = true;
        }
      });
    });

    el.btnSaveAi.addEventListener("click", saveAiConfigFromModal);
    el.btnClearAi.addEventListener("click", clearAiConfig);

    // 关闭弹窗（事件委托 + 遮罩点击）
    document.addEventListener("click", (e) => {
      const closeBtn = e.target.closest("[data-close]");
      if (closeBtn) {
        const targetModal = document.getElementById(closeBtn.dataset.close);
        if (targetModal) closeModal(targetModal);
      }
    });
    [el.modalDex, el.modalAi, el.modalPoster].forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop);
      });
    });
  }

  /* -------------------- 视图切换 -------------------- */
  function switchView(name) {
    state.view = name;
    Object.entries(el.views).forEach(([k, node]) => {
      node.classList.toggle("active", k === name);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openModal(backdrop) {
    backdrop.classList.remove("hidden");
  }

  function closeModal(backdrop) {
    backdrop.classList.add("hidden");
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add("hidden"), 2400);
  }

  /* -------------------- 首页样本预览 -------------------- */
  function initPreviewSwitcher() {
    el.previewSwitcher.innerHTML = PREVIEW_CODES.map(
      (code, idx) =>
        `<button type="button" class="switch-pill ${idx === 0 ? "active" : ""}" data-pidx="${idx}">${code}</button>`
    ).join("");

    el.previewSwitcher.addEventListener("click", (e) => {
      const btn = e.target.closest(".switch-pill");
      if (!btn) return;
      renderPreview(Number(btn.dataset.pidx));
    });
  }

  function renderPreview(idx) {
    state.previewIdx = idx;
    const code = PREVIEW_CODES[idx];
    const profile = PROFILES[code];
    const fam = FAMILIES[profile.family];

    el.previewCode.textContent = code;
    el.previewCode.style.color = fam.color;
    el.previewAvatar.innerHTML = renderAvatarHTML(code);
    el.previewTitle.textContent = profile.title;
    el.previewQuote.textContent = `“${profile.oneLiner}”`;
    el.previewTags.innerHTML = profile.tags.map((t) => `<span class="mini-tag">#${t}</span>`).join("");

    el.previewSwitcher.querySelectorAll(".switch-pill").forEach((pill, i) => {
      pill.classList.toggle("active", i === idx);
    });
  }

  /* -------------------- 答题流程 -------------------- */
  function captureSetupInputs() {
    state.parentA = el.inputParentA.value.trim();
    state.parentB = el.inputParentB.value.trim();
  }

  function startQuiz() {
    captureSetupInputs();
    state.currentQ = 0;
    state.answers = new Array(QUESTIONS.length).fill(null);
    state.isAdvancing = false;
    switchView("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    const q = QUESTIONS[state.currentQ];
    const stepNum = String(state.currentQ + 1).padStart(2, "0");
    const totalNum = String(QUESTIONS.length).padStart(2, "0");

    el.quizStepText.textContent = `${stepNum} / ${totalNum}`;
    el.quizDimBadge.textContent = `维度 · ${q.dimLabel}`;
    el.quizProgressFill.style.width = `${((state.currentQ + 1) / QUESTIONS.length) * 100}%`;
    el.questionScene.textContent = `场景：${q.scene}`;
    el.questionTitle.textContent = q.title;
    el.btnPrevQuestion.textContent = state.currentQ === 0 ? "← 返回首页" : "← 上一题";

    const chosenIdx = state.answers[state.currentQ];
    el.optionsList.innerHTML = q.options
      .map(
        (opt, idx) => `
          <button type="button" class="option-btn ${chosenIdx === idx ? "selected" : ""}" data-oidx="${idx}">
            <span class="option-letter">${opt.letter}</span>
            <span class="option-text">${opt.text}</span>
          </button>
        `
      )
      .join("");

    el.optionsList.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectOption(Number(btn.dataset.oidx)));
    });

    updateGeneCapsules(q.axis);
  }

  function updateGeneCapsules(activeAxis) {
    const tally = computeAxisScores(false);
    el.geneCapsules.querySelectorAll(".capsule").forEach((cap) => {
      const axis = cap.dataset.axis;
      const valEl = cap.querySelector(".cap-v");
      cap.classList.toggle("active-axis", axis === activeAxis);

      const info = tally[axis];
      if (info.answered > 0) {
        cap.classList.add("locked");
        valEl.textContent = info.letter;
      } else {
        cap.classList.remove("locked");
        valEl.textContent = "?";
      }
    });
  }

  function selectOption(optionIdx) {
    if (state.isAdvancing) return;
    state.answers[state.currentQ] = optionIdx;

    el.optionsList.querySelectorAll(".option-btn").forEach((btn, idx) => {
      btn.classList.toggle("selected", idx === optionIdx);
    });

    updateGeneCapsules(QUESTIONS[state.currentQ].axis);

    state.isAdvancing = true;
    setTimeout(() => {
      state.isAdvancing = false;
      if (state.currentQ < QUESTIONS.length - 1) {
        state.currentQ += 1;
        renderQuestion();
      } else {
        finishQuiz();
      }
    }, 220);
  }

  /* -------------------- 计分引擎 -------------------- */
  function computeAxisScores(isFinal) {
    const res = {};
    AXES.forEach((axisDef) => {
      let score = 0;
      let answered = 0;
      let lastScore = 1;
      QUESTIONS.forEach((q, idx) => {
        if (q.axis !== axisDef.key) return;
        const aIdx = state.answers[idx];
        if (aIdx !== null && aIdx !== undefined) {
          const s = q.options[aIdx].score;
          score += s;
          answered += 1;
          lastScore = s;
        }
      });

      // 防止恰好 0 分平票，按该维度最后一题倾向打破平局
      const effective = score === 0 ? lastScore : score;
      const isLeft = effective >= 0;
      const letter = isLeft ? axisDef.leftCode : axisDef.rightCode;

      // 3 题满分 ±6，映射为 54% ~ 94%
      const absNorm = Math.min(6, Math.abs(score));
      const dominantPct = isFinal ? Math.round(54 + (absNorm / 6) * 40) : 50;
      const leftPct = isLeft ? dominantPct : 100 - dominantPct;
      const rightPct = 100 - leftPct;

      res[axisDef.key] = {
        ...axisDef,
        score,
        answered,
        isLeft,
        letter,
        dominantPct,
        leftPct,
        rightPct
      };
    });
    return res;
  }

  function resolveGender(code) {
    if (state.genderPref === "girl") return { key: "girl", label: "小棉袄 · 女孩" };
    if (state.genderPref === "boy") return { key: "boy", label: "小骑士 · 男孩" };
    // 随机盲盒：结合答题特征和随机数决定
    const seed = code.charCodeAt(0) + code.charCodeAt(2) + Math.floor(Math.random() * 100);
    return seed % 2 === 0
      ? { key: "girl", label: "盲盒开出 · 女孩" }
      : { key: "boy", label: "盲盒开出 · 男孩" };
  }

  function generateSerial() {
    const now = new Date();
    const y = now.getFullYear();
    const num = String(Math.floor(1000 + Math.random() * 9000));
    return `NO. BB-${y}-${num}`;
  }

  async function finishQuiz() {
    const axisResults = computeAxisScores(true);
    const code = AXES.map((a) => axisResults[a.key].letter).join("");
    const profile = PROFILES[code] || PROFILES.SWHF;
    const gender = resolveGender(code);

    const chosenNotes = QUESTIONS.map((q, idx) => {
      const opt = q.options[state.answers[idx]];
      return opt ? { scene: q.scene, title: q.title, choice: opt.text, note: opt.note } : null;
    }).filter(Boolean);

    state.result = {
      code,
      profile,
      family: FAMILIES[profile.family],
      axes: axisResults,
      gender,
      serial: generateSerial(),
      ownerText: buildOwnerText(),
      chosenNotes,
      isDemo: false,
      aiGenerated: null,
      aiError: ""
    };

    switchView("analyzing");
    el.analyzingCode.textContent = "? - ? - ? - ?";
    el.analyzingTitle.textContent = "正在拼装宝宝基因档案…";
    el.analyzingSub.textContent = "正在计算 4 维人格占比与隐性彩蛋";

    // 逐位揭晓基因代码的小动画
    const letters = code.split("");
    for (let i = 0; i < letters.length; i++) {
      await wait(240);
      const shown = letters.map((l, idx) => (idx <= i ? l : "?")).join(" - ");
      el.analyzingCode.textContent = shown;
    }

    // 如果配置并开启了真实 AI 引擎，实时请求
    if (isAiReady() && state.aiConfig.enabled) {
      el.analyzingTitle.textContent = "AI 正在结合你的 12 题回答深度推演…";
      el.analyzingSub.textContent = `模型：${state.aiConfig.model}`;
      await runAiEnrichment(state.result);
    } else {
      await wait(260);
    }

    renderResult(state.result);
    switchView("result");
  }

  function showDirectProfile(code, isDemo) {
    const profile = PROFILES[code] || PROFILES.SWHF;
    const letters = code.split("");
    const fakeAxes = {};
    AXES.forEach((a, i) => {
      const isLeft = letters[i] === a.leftCode;
      const dom = 68 + ((i * 7 + code.charCodeAt(i)) % 22);
      fakeAxes[a.key] = {
        ...a,
        isLeft,
        letter: letters[i],
        dominantPct: dom,
        leftPct: isLeft ? dom : 100 - dom,
        rightPct: isLeft ? 100 - dom : dom
      };
    });

    state.result = {
      code,
      profile,
      family: FAMILIES[profile.family],
      axes: fakeAxes,
      gender: resolveGender(code),
      serial: generateSerial(),
      ownerText: isDemo ? "样本参考档案" : buildOwnerText(),
      chosenNotes: [],
      isDemo: Boolean(isDemo),
      aiGenerated: null,
      aiError: ""
    };

    renderResult(state.result);
    switchView("result");
  }

  function buildOwnerText() {
    if (state.parentA && state.parentB) {
      return `${state.parentA} × ${state.parentB} 的未来小孩`;
    }
    if (state.parentA) {
      return `${state.parentA} 的未来小孩档案`;
    }
    return "你的未来小孩档案";
  }

  /* -------------------- 渲染结果页 -------------------- */
  function renderResult(res) {
    const { code, profile, family, axes, gender, serial, ownerText, chosenNotes, aiGenerated, aiError } = res;

    // 注入当前类型的主题色变量
    document.documentElement.style.setProperty("--theme", family.color);
    document.documentElement.style.setProperty("--theme-soft", family.soft);

    el.resSerial.textContent = serial;
    el.resOwner.textContent = ownerText;
    el.resRarity.textContent = `稀有度 ${profile.rarity}`;
    el.resAvatar.innerHTML = renderAvatarHTML(code, gender.key);
    el.resFamilyStamp.textContent = family.name;
    el.resCode.textContent = code;
    el.resGenderPill.textContent = gender.label;
    el.resTitle.textContent = profile.title;
    el.resOneLiner.textContent = `“${profile.oneLiner}”`;

    el.resTags.innerHTML = profile.tags.map((t) => `<span class="cert-tag">#${t}</span>`).join("");

    // 4 维进度条
    el.resBars.innerHTML = AXES.map((a) => {
      const info = axes[a.key];
      const fillClass = info.isLeft ? "from-left" : "from-right";
      return `
        <div class="bar-item">
          <div class="bar-labels">
            <span class="${info.isLeft ? "dominant" : ""}">${a.leftCode} ${a.leftName} ${info.leftPct}%</span>
            <span class="${!info.isLeft ? "dominant" : ""}">${info.rightPct}% ${a.rightName} ${a.rightCode}</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill ${fillClass}" style="width: ${info.dominantPct}%"></div>
          </div>
        </div>
      `;
    }).join("");

    // 4 块深度报告
    el.resPersonality.textContent = profile.personality;
    el.resAppearance.textContent = profile.appearance;
    el.resScene5.textContent = profile.scene5;
    el.resCareers.innerHTML = profile.careers.map((c) => `<span class="career-chip">${c}</span>`).join("");
    el.resTalent.textContent = profile.talent;
    el.resParenting.textContent = profile.parenting;

    // 结合用户实际作答的关键词补充一句动态亲子彩蛋
    const traitHint =
      chosenNotes.length >= 3
        ? `（你身上「${chosenNotes[0].note}」「${chosenNotes[5].note}」「${chosenNotes[11].note}」这几股劲儿，八成会精准遗传给 ta。）`
        : "";
    el.resChemistry.textContent = profile.chemistry + traitHint;

    // 彩蛋区：小名 + 18 岁的话 + AI 深度点评
    const nicknames = aiGenerated?.nicknames?.length ? aiGenerated.nicknames : profile.nicknames;
    const letter = aiGenerated?.letter18 || profile.letter18;

    el.resNicknames.innerHTML =
      `<span class="nick-label">推荐小名：</span>` +
      nicknames.map((n) => `<span class="nick-chip">${escapeHtml(n)}</span>`).join("");
    el.resFutureLetter.textContent = letter;

    if (aiGenerated) {
      el.aiSourceTag.textContent = `AI ENGINE · ${state.aiConfig.model} 实时推演`;
      el.btnRerunAi.textContent = "换个角度再推演";
      if (aiGenerated.commentary) {
        el.aiExtraText.textContent = aiGenerated.commentary;
        el.aiExtraBlock.classList.remove("hidden");
      } else {
        el.aiExtraBlock.classList.add("hidden");
      }
    } else {
      el.aiSourceTag.textContent = res.isDemo
        ? "LOCAL ENGINE · 样本图鉴模式"
        : "LOCAL ENGINE · 结合你的 12 题回答";
      el.btnRerunAi.textContent = isAiReady() ? "用 AI 深度重写" : "接入 AI 深度推演";
      el.aiExtraBlock.classList.add("hidden");
    }

    if (aiError) {
      el.aiErrorNote.textContent = aiError;
      el.aiErrorNote.classList.remove("hidden");
    } else {
      el.aiErrorNote.classList.add("hidden");
    }
  }

  /* -------------------- 可选 AI 大模型深度推演 -------------------- */
  function loadAiConfig() {
    try {
      const raw = localStorage.getItem(AI_STORAGE_KEY);
      if (!raw) return { enabled: false, endpoint: "", model: "", key: "" };
      return JSON.parse(raw);
    } catch {
      return { enabled: false, endpoint: "", model: "", key: "" };
    }
  }

  function isAiReady() {
    return Boolean(state.aiConfig.endpoint && state.aiConfig.model && state.aiConfig.key);
  }

  function syncAiStatusUi() {
    const ready = isAiReady() && state.aiConfig.enabled;
    el.btnOpenAiModal.classList.toggle("connected", ready);
  }

  function openAiModal() {
    el.aiEnabled.checked = Boolean(state.aiConfig.enabled);
    el.aiEndpoint.value = state.aiConfig.endpoint || "";
    el.aiModel.value = state.aiConfig.model || "";
    el.aiKey.value = state.aiConfig.key || "";
    openModal(el.modalAi);
  }

  function saveAiConfigFromModal() {
    state.aiConfig = {
      enabled: el.aiEnabled.checked,
      endpoint: el.aiEndpoint.value.trim(),
      model: el.aiModel.value.trim(),
      key: el.aiKey.value.trim()
    };
    localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(state.aiConfig));
    syncAiStatusUi();
    closeModal(el.modalAi);
    showToast(isAiReady() ? "AI 引擎配置已保存在本地" : "已保存（填写完整地址/模型/Key 后生效）");
    if (state.view === "result" && state.result) {
      renderResult(state.result);
    }
  }

  function clearAiConfig() {
    state.aiConfig = { enabled: false, endpoint: "", model: "", key: "" };
    localStorage.removeItem(AI_STORAGE_KEY);
    el.aiEnabled.checked = false;
    el.aiEndpoint.value = "";
    el.aiModel.value = "";
    el.aiKey.value = "";
    syncAiStatusUi();
    showToast("已清空本地 AI 配置");
  }

  async function handleManualAiGenerate() {
    if (!state.result) return;
    if (!isAiReady()) {
      openAiModal();
      return;
    }

    el.btnRerunAi.disabled = true;
    el.btnRerunAi.textContent = "AI 推演中…";
    el.aiErrorNote.classList.add("hidden");

    await runAiEnrichment(state.result);
    el.btnRerunAi.disabled = false;
    renderResult(state.result);
    if (!state.result.aiError) {
      showToast("AI 深度推演已更新");
    }
  }

  async function runAiEnrichment(res) {
    res.aiError = "";
    const answersSummary =
      res.chosenNotes.length > 0
        ? res.chosenNotes.map((n, i) => `${i + 1}. [${n.scene}] 选了：${n.choice}`).join("\n")
        : "（当前为直接查看样本档案，无逐题作答记录）";

    const prompt = `你是一个幽默、接地气、完全没有AI客服腔的中文文案策划。
用户刚刚做完「看看你会生一个什么样的小孩」16型性格测试。
基础信息：
- 归属：${res.ownerText}
- 宝宝代码：${res.code}（${res.profile.title}，${res.gender.label}）
- 四个维度倾向：${AXES.map((a) => `${a.label}偏${res.axes[a.key].letter}(${res.axes[a.key].dominantPct}%)`).join("，")}
- 用户作答细节：
${answersSummary}

请严格按 JSON 格式返回，不要带 markdown 代码块，字段如下：
{
  "nicknames": ["小名1", "小名2", "小名3"],
  "letter18": "小孩18岁时对父母说的一句话，带引号，30-55字，真实戳人不要鸡汤",
  "commentary": "结合上面用户的具体回答细节，写一段100-140字的毒舌又暖心的专属带娃预言，短句有画面感"
}`;

    try {
      const resp = await fetch(state.aiConfig.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${state.aiConfig.key}`
        },
        body: JSON.stringify({
          model: state.aiConfig.model,
          temperature: 0.85,
          messages: [
            { role: "system", content: "只输出合法 JSON，不输出任何多余解释。" },
            { role: "user", content: prompt }
          ]
        })
      });

      if (!resp.ok) {
        const errText = await resp.text().catch(() => "");
        throw new Error(`接口返回 HTTP ${resp.status}${errText ? "：" + errText.slice(0, 80) : ""}`);
      }

      const data = await resp.json();
      const rawContent = data?.choices?.[0]?.message?.content || "";
      const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("模型未返回标准 JSON 内容");

      const parsed = JSON.parse(jsonMatch[0]);
      res.aiGenerated = {
        nicknames: Array.isArray(parsed.nicknames) ? parsed.nicknames.slice(0, 3) : res.profile.nicknames,
        letter18: parsed.letter18 || res.profile.letter18,
        commentary: parsed.commentary || ""
      };
    } catch (err) {
      res.aiError = `AI 接口调用失败（已保留本地推演结果）：${err.message}。如果是浏览器跨域拦截，可在本地代理或换支持浏览器直连的兼容接口。`;
    }
  }

  /* -------------------- 16 型全图鉴 -------------------- */
  function renderDex(familyFilter) {
    const list = Object.values(PROFILES).filter(
      (p) => familyFilter === "all" || p.family === familyFilter
    );

    el.dexGrid.innerHTML = list
      .map((p) => {
        const fam = FAMILIES[p.family];
        return `
          <button type="button" class="dex-item" data-code="${p.code}">
            <div class="dex-avatar" style="background:${fam.soft}">${renderAvatarHTML(p.code)}</div>
            <div class="dex-meta">
              <div class="dex-code" style="color:${fam.color}">${p.code} · ${fam.name}</div>
              <div class="dex-name">${p.title}</div>
              <div class="dex-brief">${p.oneLiner}</div>
            </div>
          </button>
        `;
      })
      .join("");

    el.dexGrid.querySelectorAll(".dex-item").forEach((item) => {
      item.addEventListener("click", () => {
        closeModal(el.modalDex);
        captureSetupInputs();
        showDirectProfile(item.dataset.code, true);
      });
    });
  }

  /* -------------------- 复制纯文字结果 -------------------- */
  async function copyResultText() {
    if (!state.result) return;
    const r = state.result;
    const nicknames = (r.aiGenerated?.nicknames || r.profile.nicknames).join(" / ");
    const letter = r.aiGenerated?.letter18 || r.profile.letter18;
    const barsText = AXES.map((a) => {
      const info = r.axes[a.key];
      const name = info.isLeft ? a.leftName : a.rightName;
      return `· ${a.label}：${info.letter} ${name} (${info.dominantPct}%)`;
    }).join("\n");

    const text = [
      `【看看你会生一个什么样的小孩】测试结果`,
      `档案编号：${r.serial}`,
      `宝宝人格：${r.code} · ${r.profile.title}（${r.gender.label}｜稀有度 ${r.profile.rarity}）`,
      `一句话总结：${r.profile.oneLiner}`,
      ``,
      barsText,
      ``,
      `5岁名场面：${r.profile.scene5}`,
      `推荐小名：${nicknames}`,
      `18岁对你说：${letter}`
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      showToast("文字战报已复制，直接去粘贴分享吧");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("文字战报已复制");
    }
  }

  /* -------------------- 原生 Canvas 2x 高清海报 -------------------- */
  async function openPosterModal() {
    if (!state.result) return;
    try {
      state.posterDataUrl = await buildPosterDataUrl(state.result);
      el.posterPreviewImg.src = state.posterDataUrl;
      openModal(el.modalPoster);
    } catch (err) {
      showToast("海报生成失败：" + err.message);
    }
  }

  function downloadPosterFile() {
    if (!state.posterDataUrl || !state.result) return;
    const a = document.createElement("a");
    a.href = state.posterDataUrl;
    a.download = `未来小孩档案-${state.result.code}-${state.result.profile.title}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast("高清海报已开始下载");
  }

  function buildPosterDataUrl(res) {
    return new Promise((resolve, reject) => {
      const W = 900;
      const H = 1360;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      const theme = res.family.color;
      const themeSoft = res.family.soft;
      const fontSans = '"PingFang SC", "Microsoft YaHei", sans-serif';
      const fontMono = '"JetBrains Mono", Consolas, monospace';

      // 外底色
      ctx.fillStyle = "#EEF2F6";
      ctx.fillRect(0, 0, W, H);

      // 主卡片
      const cx = 44;
      const cy = 44;
      const cw = W - 88;
      const ch = H - 88;
      drawRoundRect(ctx, cx, cy, cw, ch, 34, "#FFFFFF", "#D8E0EA", 2);

      // 顶部彩条
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(cx, cy, cw, 16, [34, 34, 0, 0]);
      ctx.fillStyle = theme;
      ctx.fill();
      ctx.restore();

      // 顶部栏文字
      ctx.fillStyle = "#5A6578";
      ctx.font = `700 22px ${fontMono}`;
      ctx.fillText(res.serial, cx + 42, cy + 68);

      ctx.fillStyle = theme;
      ctx.font = `700 22px ${fontSans}`;
      const rarityText = `稀有度 ${res.profile.rarity}`;
      const rarityW = ctx.measureText(rarityText).width;
      drawRoundRect(ctx, cx + cw - rarityW - 74, cy + 40, rarityW + 34, 40, 20, themeSoft);
      ctx.fillStyle = theme;
      ctx.fillText(rarityText, cx + cw - rarityW - 57, cy + 68);

      // 虚线分割
      drawDashedLine(ctx, cx + 40, cy + 98, cx + cw - 40, cy + 98, "#D8E0EA");

      // 归属小标题
      ctx.fillStyle = "#5A6578";
      ctx.font = `600 24px ${fontSans}`;
      ctx.fillText(res.ownerText, cx + 42, cy + 144);

      // 右侧大标题信息
      const infoX = cx + 264;
      ctx.fillStyle = theme;
      ctx.font = `800 56px ${fontMono}`;
      ctx.fillText(res.code, infoX, cy + 228);

      // 性别标签
      ctx.font = `700 21px ${fontSans}`;
      const gW = ctx.measureText(res.gender.label).width;
      drawRoundRect(ctx, infoX + 188, cy + 188, gW + 30, 38, 19, "#F4F7FB", "#D8E0EA", 1.5);
      ctx.fillStyle = "#5A6578";
      ctx.fillText(res.gender.label, infoX + 203, cy + 214);

      // 宝宝称号
      ctx.fillStyle = "#141B29";
      ctx.font = `800 44px ${fontSans}`;
      ctx.fillText(res.profile.title, infoX, cy + 292);

      // 一句话总结（自动换行）
      ctx.fillStyle = "#5A6578";
      ctx.font = `500 24px ${fontSans}`;
      drawWrappedText(ctx, `“${res.profile.oneLiner}”`, infoX, cy + 338, cw - 306, 36, 2);

      // 标签胶囊
      let tagX = cx + 42;
      const tagY = cy + 426;
      res.profile.tags.forEach((t) => {
        ctx.font = `700 22px ${fontSans}`;
        const label = `#${t}`;
        const tw = ctx.measureText(label).width + 32;
        drawRoundRect(ctx, tagX, tagY, tw, 42, 12, themeSoft);
        ctx.fillStyle = theme;
        ctx.fillText(label, tagX + 16, tagY + 29);
        tagX += tw + 14;
      });

      // 撕票线
      drawDashedLine(ctx, cx + 24, cy + 500, cx + cw - 24, cy + 500, "#CBD5E1");
      ctx.fillStyle = "#EEF2F6";
      ctx.beginPath();
      ctx.arc(cx, cy + 500, 18, 0, Math.PI * 2);
      ctx.arc(cx + cw, cy + 500, 18, 0, Math.PI * 2);
      ctx.fill();

      // 四维进度条区
      ctx.fillStyle = "#5A6578";
      ctx.font = `700 22px ${fontSans}`;
      ctx.fillText("四维基因倾向", cx + 42, cy + 548);

      AXES.forEach((a, idx) => {
        const info = res.axes[a.key];
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const bx = cx + 42 + col * 378;
        const by = cy + 586 + row * 82;
        const bw = 350;

        ctx.font = `${info.isLeft ? "700" : "500"} 20px ${fontSans}`;
        ctx.fillStyle = info.isLeft ? "#141B29" : "#7A869A";
        ctx.fillText(`${a.leftCode} ${a.leftName} ${info.leftPct}%`, bx, by);

        const rightStr = `${info.rightPct}% ${a.rightName} ${a.rightCode}`;
        ctx.font = `${!info.isLeft ? "700" : "500"} 20px ${fontSans}`;
        ctx.fillStyle = !info.isLeft ? "#141B29" : "#7A869A";
        const rw = ctx.measureText(rightStr).width;
        ctx.fillText(rightStr, bx + bw - rw, by);

        // 进度条轨道
        drawRoundRect(ctx, bx, by + 14, bw, 16, 8, "#E9EFF6");
        const fillW = Math.round((bw * info.dominantPct) / 100);
        const fillX = info.isLeft ? bx : bx + bw - fillW;
        drawRoundRect(ctx, fillX, by + 14, fillW, 16, 8, theme);
      });

      // 5 岁名场面盒子
      const box1Y = cy + 768;
      drawRoundRect(ctx, cx + 42, box1Y, cw - 84, 194, 20, "#F7F9FC", "#E1E8F0", 1.5);
      ctx.fillStyle = theme;
      ctx.font = `700 21px ${fontSans}`;
      ctx.fillText("01 · 5 岁经典名场面", cx + 68, box1Y + 42);
      ctx.fillStyle = "#141B29";
      ctx.font = `500 23px ${fontSans}`;
      drawWrappedText(ctx, res.profile.scene5, cx + 68, box1Y + 84, cw - 136, 36, 3);

      // 18 岁的话 & 推荐小名
      const box2Y = cy + 984;
      const nicknames = (res.aiGenerated?.nicknames || res.profile.nicknames).join(" · ");
      const letter = res.aiGenerated?.letter18 || res.profile.letter18;
      drawRoundRect(ctx, cx + 42, box2Y, cw - 84, 198, 20, themeSoft, "#E1E8F0", 1);
      ctx.fillStyle = theme;
      ctx.font = `700 21px ${fontSans}`;
      ctx.fillText(`02 · 18 岁对你说的话   ｜   推荐小名：${nicknames}`, cx + 68, box2Y + 42);
      ctx.fillStyle = "#141B29";
      ctx.font = `600 24px ${fontSans}`;
      drawWrappedText(ctx, letter, cx + 68, box2Y + 88, cw - 136, 38, 3);

      // 底部落款
      ctx.fillStyle = "#8894A8";
      ctx.font = `600 20px ${fontSans}`;
      ctx.fillText("《看看你会生一个什么样的小孩》· 16型未来宝宝人格测试", cx + 42, cy + ch - 34);
      ctx.font = `700 20px ${fontMono}`;
      const stamp = `BB-16 · ${res.family.name}`;
      const stW = ctx.measureText(stamp).width;
      ctx.fillText(stamp, cx + cw - 42 - stW, cy + ch - 34);

      // 绘制圆角动漫头像到左侧头像框（按男宝/女宝自动选对应动漫图，加载失败自动回退 SVG）
      const avatarUrl = getAvatarSrc(res.code, res.gender.key);
      const drawClippedAvatar = (imageEl) => {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(cx + 42, cy + 178, 196, 196, 30);
        ctx.clip();
        ctx.drawImage(imageEl, cx + 42, cy + 178, 196, 196);
        ctx.restore();
        drawRoundRect(ctx, cx + 42, cy + 178, 196, 196, 30, null, "#D8E0EA", 2.5);
      };

      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          drawClippedAvatar(img);
          resolve(canvas.toDataURL("image/png"));
        } catch {
          fallbackSvgAvatar();
        }
      };
      img.onerror = () => fallbackSvgAvatar();

      function fallbackSvgAvatar() {
        const svgStr = renderAvatarSVG(res.code);
        const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(svgBlob);
        const fbImg = new Image();
        fbImg.onload = () => {
          drawRoundRect(ctx, cx + 42, cy + 178, 196, 196, 30, themeSoft, "#D8E0EA", 2);
          ctx.drawImage(fbImg, cx + 52, cy + 188, 176, 176);
          URL.revokeObjectURL(url);
          resolve(canvas.toDataURL("image/png"));
        };
        fbImg.onerror = () => {
          URL.revokeObjectURL(url);
          resolve(canvas.toDataURL("image/png"));
        };
        fbImg.src = url;
      }

      img.src = avatarUrl;
    });
  }

  function drawRoundRect(ctx, x, y, w, h, r, fill, stroke, lineWidth = 1) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawDashedLine(ctx, x1, y1, x2, y2, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const chars = Array.from(text);
    let line = "";
    let lineCount = 0;

    for (let i = 0; i < chars.length; i++) {
      const testLine = line + chars[i];
      if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
        lineCount += 1;
        if (lineCount >= maxLines) {
          ctx.fillText(line.slice(0, -1) + "…", x, y);
          return;
        }
        ctx.fillText(line, x, y);
        line = chars[i];
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, y);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  init();
})();
