(function (global) {
  "use strict";

  const MODULE_FILTER_LABELS = Object.freeze({
    A: "A – ÁMVEÜV",
    B: "B – ÁÜTIV",
    3312: "3312 – Targonca",
    4361: "4361 – Híddaru",
  });

  const IGNORED_SHORTCUT_TAGS = new Set(["INPUT", "TEXTAREA", "SELECT"]);

  /**
   * Determines whether keyboard shortcuts should be ignored for the given event target.
   * @param {EventTarget|null|undefined} target
   * @returns {boolean}
   */
  function shouldIgnoreShortcut(target) {
    if (!target) {
      return false;
    }
    if (target.isContentEditable === true) {
      return true;
    }
    const tag = typeof target.tagName === "string" ? target.tagName.toUpperCase() : "";
    return IGNORED_SHORTCUT_TAGS.has(tag);
  }

  function getModuleButtonLabel(mod) {
    if (!mod) {
      return "";
    }
    const base = Object.prototype.hasOwnProperty.call(MODULE_FILTER_LABELS, mod.id)
      ? MODULE_FILTER_LABELS[mod.id]
      : mod.id + " – " + (mod.shortName || mod.name || "");
    const count = Array.isArray(mod.topics) ? mod.topics.length : 0;
    return base + " (" + count + ")";
  }

  function init() {
    if (typeof document === "undefined" || !document || typeof document.getElementById !== "function") {
      return false;
    }

    const data = global.VIZSGA_DATA;
    const dom = global.VIZSGA_DOM;
    const storageApi = global.VIZSGA_STORAGE;
    const flashcardsApi = global.VIZSGA_FLASHCARDS;
    const quizApi = global.VIZSGA_QUIZ;
    const readerApi = global.VIZSGA_READER;

    if (!data || !dom || !storageApi || !flashcardsApi || !quizApi || !readerApi) {
      return false;
    }

    const flashcardsEl = document.getElementById("view-flashcards");
    const quizEl = document.getElementById("view-quiz");
    const readerEl = document.getElementById("view-reader");
    const filterEl = document.getElementById("module-filter");
    const progressEl = document.getElementById("progress-summary");
    const tabsEl = document.getElementById("view-tabs");
    const warningEl = document.getElementById("storage-warning");
    const resetBtn = document.getElementById("reset-progress-btn");

    if (!flashcardsEl || !quizEl || !readerEl) {
      return false;
    }

    const store = storageApi.defaultStore;
    if (warningEl && store && typeof store.isPersistent === "function") {
      warningEl.hidden = store.isPersistent();
    }

    let selectedModuleId = "all";
    let activeTab = "flashcards";

    const viewPanels = {
      flashcards: flashcardsEl,
      quiz: quizEl,
      reader: readerEl,
    };

    const tabButtons = tabsEl
      ? Array.from(tabsEl.querySelectorAll("[data-tab]"))
      : [];

    function renderProgressSummary() {
      if (!progressEl) {
        return;
      }
      const el = dom.el;
      const topics = data.getTopicsByModule(selectedModuleId);
      const stats = store.getStats(topics.map((t) => t.id));
      const total = stats.total;
      const pctKnown = total > 0 ? Math.round((stats.known / total) * 100) : 0;

      const makeSegment = (cls, count, label) => {
        const seg = el("div", {
          className: "progress-segment " + cls,
          title: label + ": " + count,
        });
        const widthPct = total > 0 ? (count / total) * 100 : 0;
        if (seg.style) {
          seg.style.width = widthPct.toFixed(2) + "%";
        }
        return seg;
      };

      const makeLegend = (dotCls, label, count) =>
        el("span", { className: "legend-item" }, [
          el("span", { className: "legend-dot " + dotCls, "aria-hidden": "true" }),
          el("span", { text: label + ": " + count }),
        ]);

      dom.clear(progressEl);
      progressEl.appendChild(
        el("div", { className: "progress-header" }, [
          el("span", { className: "progress-title", text: "Haladás" }),
          el("span", {
            className: "progress-ratio",
            text: stats.known + " / " + total + " tudott (" + pctKnown + "%)",
          }),
        ])
      );
      progressEl.appendChild(
        el(
          "div",
          {
            className: "progress-bar",
            role: "img",
            "aria-label":
              "Tudom: " +
              stats.known +
              ", Részben: " +
              stats.partial +
              ", Nem tudom: " +
              stats.unknown +
              ", Még nem nézett: " +
              stats.unseen,
          },
          [
            makeSegment("segment-known", stats.known, "Tudom"),
            makeSegment("segment-partial", stats.partial, "Részben"),
            makeSegment("segment-unknown", stats.unknown, "Nem tudom"),
            makeSegment("segment-unseen", stats.unseen, "Még nem nézett"),
          ]
        )
      );
      progressEl.appendChild(
        el("div", { className: "progress-legend" }, [
          makeLegend("dot-known", "Tudom", stats.known),
          makeLegend("dot-partial", "Részben", stats.partial),
          makeLegend("dot-unknown", "Nem tudom", stats.unknown),
          makeLegend("dot-unseen", "Még nem nézett", stats.unseen),
        ])
      );
    }

    function renderModuleFilter() {
      if (!filterEl) {
        return;
      }
      const el = dom.el;
      const allCount = data.getAllTopics().length;
      const items = [
        { id: "all", label: "Összes (" + allCount + ")" },
        ...data.modules.map((mod) => ({
          id: mod.id,
          label: getModuleButtonLabel(mod),
        })),
      ];

      dom.clear(filterEl);
      for (const item of items) {
        const isActive = selectedModuleId === item.id;
        filterEl.appendChild(
          el("button", {
            type: "button",
            className: "btn filter-btn" + (isActive ? " is-active" : ""),
            dataset: { module: item.id },
            "aria-pressed": isActive ? "true" : "false",
            text: item.label,
            onClick: () => {
              applyModuleFilter(item.id);
            },
          })
        );
      }
    }

    let flashcardsController = null;
    let quizController = null;
    let readerController = null;

    function applyModuleFilter(moduleId) {
      selectedModuleId = moduleId || "all";
      renderModuleFilter();
      renderProgressSummary();
      if (flashcardsController) {
        flashcardsController.setModule(selectedModuleId);
      }
      if (quizController) {
        quizController.setModule(selectedModuleId);
      }
      if (readerController) {
        readerController.setModule(selectedModuleId);
      }
    }

    function setActiveTab(tabId) {
      if (!Object.prototype.hasOwnProperty.call(viewPanels, tabId)) {
        return;
      }
      activeTab = tabId;

      for (const btn of tabButtons) {
        const btnTab = btn.getAttribute("data-tab");
        const isSelected = btnTab === activeTab;
        btn.setAttribute("aria-selected", isSelected ? "true" : "false");
        if (btn.classList && typeof btn.classList.toggle === "function") {
          btn.classList.toggle("is-active", isSelected);
        }
      }

      for (const [id, panel] of Object.entries(viewPanels)) {
        panel.hidden = id !== activeTab;
      }

      if (activeTab === "flashcards" && flashcardsController) {
        flashcardsController.render();
      } else if (activeTab === "quiz" && quizController) {
        quizController.render();
      } else if (activeTab === "reader" && readerController) {
        readerController.render();
      }
    }

    function handleProgressChange() {
      renderProgressSummary();
    }

    function handleOpenInReader(topicId) {
      if (!topicId) {
        return;
      }
      const topic = data.findTopicById(topicId);
      if (selectedModuleId !== "all" && topic && topic.moduleId !== selectedModuleId) {
        applyModuleFilter("all");
      }
      setActiveTab("reader");
      if (readerController) {
        readerController.focusTopic(topicId);
      }
    }

    flashcardsController = flashcardsApi.createController(flashcardsEl, {
      data,
      store,
      onProgressChange: handleProgressChange,
      onOpenInReader: handleOpenInReader,
    });

    quizController = quizApi.createController(quizEl, {
      data,
      store,
      onProgressChange: handleProgressChange,
      onOpenInReader: handleOpenInReader,
    });

    readerController = readerApi.createController(readerEl, {
      data,
      store,
    });

    for (const btn of tabButtons) {
      btn.addEventListener("click", () => {
        const targetTab = btn.getAttribute("data-tab");
        if (targetTab) {
          setActiveTab(targetTab);
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const ok =
          typeof global.confirm === "function"
            ? global.confirm(
                "Biztosan törlöd az összes mentett haladást és elrontott kvízkérdést?"
              )
            : true;
        if (!ok) {
          return;
        }
        store.reset();
        renderProgressSummary();
        flashcardsController.setModule(selectedModuleId);
        quizController.setModule(selectedModuleId);
        readerController.render();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (activeTab !== "flashcards") {
        return;
      }
      if (!e || e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }
      if (shouldIgnoreShortcut(e.target)) {
        return;
      }
      const handled = flashcardsController.handleKey(e.key);
      if (
        handled &&
        (e.key === " " || e.key === "ArrowLeft" || e.key === "ArrowRight") &&
        typeof e.preventDefault === "function"
      ) {
        e.preventDefault();
      }
    });

    renderModuleFilter();
    renderProgressSummary();
    quizController.render();
    readerController.render();
    setActiveTab("flashcards");

    return true;
  }

  global.VIZSGA_APP = {
    shouldIgnoreShortcut,
    init,
  };

  if (typeof document !== "undefined" && document) {
    if (document.readyState === "loading" && typeof document.addEventListener === "function") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }
})(window);
