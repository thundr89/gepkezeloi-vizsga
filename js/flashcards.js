(function (global) {
  "use strict";

  const RATING_META = Object.freeze({
    known: { label: "Tudom", className: "rating-known" },
    partial: { label: "Részben", className: "rating-partial" },
    unknown: { label: "Nem tudom", className: "rating-unknown" },
    unseen: { label: "Még nem nézett", className: "rating-unseen" },
  });

  function getRatingMeta(rating) {
    if (rating && Object.prototype.hasOwnProperty.call(RATING_META, rating)) {
      return RATING_META[rating];
    }
    return RATING_META.unseen;
  }

  function safeRandomIndex(length, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    const raw = Math.floor(rand() * length);
    if (!Number.isFinite(raw) || raw < 0) {
      return 0;
    }
    return raw >= length ? length - 1 : raw;
  }

  function fisherYatesShuffle(items, rng) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = safeRandomIndex(i + 1, rng);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function enrichTopic(mod, topic) {
    return {
      ...topic,
      moduleId: topic.moduleId || mod.id,
      moduleShortName: topic.moduleShortName || mod.shortName,
      moduleName: topic.moduleName || mod.name,
    };
  }

  /**
   * Builds a flashcard deck according to the requested study mode.
   * @param {Array<object>} topics
   * @param {object} store
   * @param {"order"|"shuffle"|"weak"} mode
   * @param {Function} [rng=Math.random]
   * @returns {Array<object>}
   */
  function buildDeck(topics, store, mode, rng) {
    if (!Array.isArray(topics) || topics.length === 0) {
      return [];
    }
    const rand = typeof rng === "function" ? rng : Math.random;

    if (mode === "shuffle") {
      return fisherYatesShuffle(topics, rand);
    }

    if (mode === "weak") {
      const hasGetter = store && typeof store.getRating === "function";
      return topics.filter((topic) => {
        if (!topic) {
          return false;
        }
        const rating = hasGetter ? store.getRating(topic.id) : null;
        return rating !== "known";
      });
    }

    return topics.slice();
  }

  /**
   * Draws an exam set: 1 random topic per non-empty module (or 1 from a selected module).
   * @param {Array<object>} modules
   * @param {string|null|undefined} selectedModuleId
   * @param {Function} [rng=Math.random]
   * @returns {Array<object>}
   */
  function buildExamDraw(modules, selectedModuleId, rng) {
    if (!Array.isArray(modules) || modules.length === 0) {
      return [];
    }
    const rand = typeof rng === "function" ? rng : Math.random;
    const drawAll = !selectedModuleId || selectedModuleId === "all";

    if (drawAll) {
      const drawn = [];
      for (const mod of modules) {
        if (!mod || !Array.isArray(mod.topics) || mod.topics.length === 0) {
          continue;
        }
        const idx = safeRandomIndex(mod.topics.length, rand);
        drawn.push(enrichTopic(mod, mod.topics[idx]));
      }
      return drawn;
    }

    const match = modules.find((mod) => mod && mod.id === selectedModuleId);
    if (!match || !Array.isArray(match.topics) || match.topics.length === 0) {
      return [];
    }
    const idx = safeRandomIndex(match.topics.length, rand);
    return [enrichTopic(match, match.topics[idx])];
  }

  /**
   * Creates the interactive flashcards view controller.
   * @param {Element} container
   * @param {object} deps
   * @returns {{ setModule: Function, render: Function, handleKey: Function }}
   */
  function createController(container, deps) {
    const dom = global.VIZSGA_DOM;
    const data = deps.data;
    const store = deps.store;
    const onProgressChange =
      typeof deps.onProgressChange === "function" ? deps.onProgressChange : null;
    const onOpenInReader =
      typeof deps.onOpenInReader === "function" ? deps.onOpenInReader : null;

    let selectedModuleId = "all";
    let mode = "order";
    let deck = [];
    let currentIndex = 0;
    let showKeyPoints = false;
    let showDetails = false;
    let ratingFeedback = "";

    function rebuildDeck(nextMode) {
      if (nextMode) {
        mode = nextMode;
      }
      if (mode === "exam") {
        deck = buildExamDraw(data.modules, selectedModuleId);
      } else {
        const topics = data.getTopicsByModule(selectedModuleId);
        deck = buildDeck(topics, store, mode);
      }
      currentIndex = 0;
      showKeyPoints = false;
      showDetails = false;
      ratingFeedback = "";
    }

    function setModule(moduleId) {
      selectedModuleId = moduleId || "all";
      rebuildDeck(mode);
      render();
    }

    function goToIndex(nextIndex) {
      if (deck.length === 0) {
        return false;
      }
      const bounded = Math.max(0, Math.min(deck.length - 1, nextIndex));
      if (bounded !== currentIndex) {
        currentIndex = bounded;
        showKeyPoints = false;
        showDetails = false;
        ratingFeedback = "";
        render();
      }
      return true;
    }

    function rateCurrent(rating) {
      if (deck.length === 0) {
        return false;
      }
      const topic = deck[currentIndex];
      if (!topic) {
        return false;
      }
      store.setRating(topic.id, rating);
      if (onProgressChange) {
        onProgressChange();
      }
      if (mode === "weak") {
        if (rating === "known") {
          ratingFeedback =
            "Mentve: Tudom. A következő frissítéskor kikerül a gyengék közül — lépj a következő tételre.";
        } else {
          ratingFeedback = "Mentve: " + getRatingMeta(rating).label + ".";
        }
      } else {
        ratingFeedback = "";
      }
      render();
      return true;
    }

    function renderToolbar() {
      const el = dom.el;
      const modeButtons = [
        { id: "order", label: "Sorrendben" },
        { id: "shuffle", label: "Véletlen keverés" },
        { id: "weak", label: "Csak a gyengék" },
      ];

      return el("div", { className: "view-toolbar flashcard-toolbar" }, [
        el(
          "div",
          { className: "toolbar-group mode-group", role: "group", "aria-label": "Tételsorrend" },
          modeButtons.map((item) =>
            el("button", {
              type: "button",
              className: "btn mode-btn" + (mode === item.id ? " is-active" : ""),
              "aria-pressed": mode === item.id ? "true" : "false",
              text: item.label,
              onClick: () => {
                rebuildDeck(item.id);
                render();
              },
            })
          )
        ),
        el("div", { className: "toolbar-group exam-group" }, [
          el("button", {
            type: "button",
            className: "btn btn-accent exam-draw-btn" + (mode === "exam" ? " is-active" : ""),
            "aria-pressed": mode === "exam" ? "true" : "false",
            text: "Vizsgahúzás",
            onClick: () => {
              rebuildDeck("exam");
              render();
            },
          }),
        ]),
      ]);
    }

    function renderEmptyState() {
      const el = dom.el;
      const isWeakEmpty = mode === "weak";
      const message = isWeakEmpty
        ? "Ebben a témakörben minden tételt tudsz!"
        : "Nincs megjeleníthető tétel ebben a témakörben.";

      return el("div", { className: "empty-state flashcard-empty" }, [
        el("p", { className: "empty-state-message", text: message }),
        el("button", {
          type: "button",
          className: "btn btn-primary",
          text: "Vissza az összes tételhez (Sorrendben)",
          onClick: () => {
            rebuildDeck("order");
            render();
          },
        }),
      ]);
    }

    function renderCard(topic) {
      const el = dom.el;
      const currentRating = store.getRating(topic.id);
      const ratingMeta = getRatingMeta(currentRating);
      const subQuestions = Array.isArray(topic.subQuestions) ? topic.subQuestions : [];
      const keyPoints = Array.isArray(topic.keyPoints) ? topic.keyPoints : [];

      const ratingButtons = [
        { rating: "unknown", label: "Nem tudom (1)", extraClass: "btn-rate-unknown" },
        { rating: "partial", label: "Részben (2)", extraClass: "btn-rate-partial" },
        { rating: "known", label: "Tudom (3)", extraClass: "btn-rate-known" },
      ];

      return el("article", { className: "card flashcard-card", dataset: { topicId: topic.id } }, [
        mode === "exam"
          ? el("div", { className: "exam-banner" }, [
              el("strong", {
                text: "Próbavizsga húzás (" + deck.length + " tétel)",
              }),
            ])
          : null,

        el("header", { className: "flashcard-header" }, [
          el("div", { className: "flashcard-meta-left" }, [
            el("span", {
              className: "badge module-badge",
              dataset: { module: topic.moduleId },
              text: topic.moduleShortName || topic.moduleId || "",
            }),
            topic.number !== undefined && topic.number !== null
              ? el("span", {
                  className: "badge topic-number-badge",
                  text: topic.number + ". tétel",
                })
              : null,
            el("span", {
              className: "topic-counter",
              text: currentIndex + 1 + " / " + deck.length,
            }),
          ]),
          el("span", {
            className: "badge rating-badge " + ratingMeta.className,
            text: ratingMeta.label,
          }),
        ]),

        el("h2", { className: "flashcard-title", text: topic.title }),

        subQuestions.length > 0
          ? el("div", { className: "flashcard-subquestions" }, [
              el("h3", { className: "subquestions-heading", text: "Szóbeli alkérdések" }),
              el(
                "ul",
                { className: "subquestions-list" },
                subQuestions.map((sq) => el("li", { text: sq }))
              ),
            ])
          : null,

        el("div", { className: "flashcard-reveal-actions" }, [
          el("button", {
            type: "button",
            className: "btn btn-secondary reveal-btn",
            "aria-expanded": showKeyPoints ? "true" : "false",
            text: showKeyPoints ? "Kulcspontok elrejtése" : "Kulcspontok mutatása",
            onClick: () => {
              showKeyPoints = !showKeyPoints;
              render();
            },
          }),
          el("button", {
            type: "button",
            className: "btn btn-secondary reveal-btn",
            "aria-expanded": showDetails ? "true" : "false",
            text: showDetails
              ? "Részletes kidolgozás elrejtése"
              : "Részletes kidolgozás mutatása",
            onClick: () => {
              showDetails = !showDetails;
              render();
            },
          }),
        ]),

        showKeyPoints
          ? el("div", { className: "reveal-panel keypoints-panel" }, [
              el("h3", { className: "panel-heading", text: "Kulcspontok" }),
              keyPoints.length > 0
                ? el(
                    "ul",
                    { className: "keypoints-list" },
                    keyPoints.map((kp) => el("li", { text: kp }))
                  )
                : el("p", { text: "Nincsenek rögzített kulcspontok." }),
            ])
          : null,

        showDetails
          ? el("div", { className: "reveal-panel details-panel" }, [
              dom.renderSections(topic.sections),
            ])
          : null,

        el("div", { className: "flashcard-rating-section" }, [
          el(
            "div",
            { className: "rating-buttons", role: "group", "aria-label": "Önértékelés" },
            ratingButtons.map((btn) =>
              el("button", {
                type: "button",
                className:
                  "btn rate-btn " +
                  btn.extraClass +
                  (currentRating === btn.rating ? " is-selected" : ""),
                "aria-pressed": currentRating === btn.rating ? "true" : "false",
                text: btn.label,
                onClick: () => {
                  rateCurrent(btn.rating);
                },
              })
            )
          ),
          ratingFeedback
            ? el("p", { className: "rating-feedback", role: "status", text: ratingFeedback })
            : null,
        ]),

        el("footer", { className: "flashcard-nav" }, [
          el("button", {
            type: "button",
            className: "btn nav-btn",
            disabled: currentIndex === 0,
            text: "← Előző",
            onClick: () => {
              goToIndex(currentIndex - 1);
            },
          }),
          onOpenInReader
            ? el("button", {
                type: "button",
                className: "btn btn-link open-reader-btn",
                text: "Megnyitás az Olvasóban",
                onClick: () => {
                  onOpenInReader(topic.id);
                },
              })
            : null,
          el("button", {
            type: "button",
            className: "btn nav-btn",
            disabled: currentIndex >= deck.length - 1,
            text: "Következő →",
            onClick: () => {
              goToIndex(currentIndex + 1);
            },
          }),
        ]),
      ]);
    }

    function render() {
      dom.clear(container);
      const root = dom.el("div", { className: "flashcards-view" }, [
        renderToolbar(),
        deck.length === 0 ? renderEmptyState() : renderCard(deck[currentIndex]),
      ]);
      container.appendChild(root);
    }

    function handleKey(key) {
      if (deck.length === 0) {
        return false;
      }
      if (key === " ") {
        showKeyPoints = !showKeyPoints;
        render();
        return true;
      }
      if (key === "r" || key === "R") {
        showDetails = !showDetails;
        render();
        return true;
      }
      if (key === "1") {
        return rateCurrent("unknown");
      }
      if (key === "2") {
        return rateCurrent("partial");
      }
      if (key === "3") {
        return rateCurrent("known");
      }
      if (key === "ArrowLeft") {
        return goToIndex(currentIndex - 1);
      }
      if (key === "ArrowRight") {
        return goToIndex(currentIndex + 1);
      }
      return false;
    }

    rebuildDeck("order");

    return {
      setModule,
      render,
      handleKey,
    };
  }

  global.VIZSGA_FLASHCARDS = {
    buildDeck,
    buildExamDraw,
    createController,
  };
})(window);
