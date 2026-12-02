(function (global) {
  "use strict";

  const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];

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

  /**
   * Shuffles a question's answer options while tracking the new correct index.
   * @param {object} question
   * @param {Function} [rng=Math.random]
   * @returns {object}
   */
  function shuffleOptions(question, rng) {
    const rand = typeof rng === "function" ? rng : Math.random;
    const options = Array.isArray(question && question.options) ? question.options : [];
    const indices = [];
    for (let i = 0; i < options.length; i += 1) {
      indices.push(i);
    }
    const shuffledIndices = fisherYatesShuffle(indices, rand);
    const shuffledOptions = shuffledIndices.map((idx) => options[idx]);
    const shuffledCorrectIndex = shuffledIndices.indexOf(question.correctIndex);

    return {
      ...question,
      shuffledOptions,
      shuffledCorrectIndex,
    };
  }

  /**
   * Builds a randomized quiz session from a question pool.
   * @param {Array<object>} pool
   * @param {object} store
   * @param {{ count?: number|"all", wrongOnly?: boolean }} [options]
   * @param {Function} [rng=Math.random]
   * @returns {Array<object>}
   */
  function buildQuizSession(pool, store, options, rng) {
    if (!Array.isArray(pool) || pool.length === 0) {
      return [];
    }
    const opts = options || {};
    const count = opts.count;
    const wrongOnly = Boolean(opts.wrongOnly);
    const rand = typeof rng === "function" ? rng : Math.random;

    let candidates = pool.slice();

    if (wrongOnly) {
      const wrongIds =
        store && typeof store.getWrongQuizIds === "function"
          ? store.getWrongQuizIds()
          : [];
      const wrongSet = new Set(wrongIds);
      candidates = candidates.filter((item) => item && wrongSet.has(item.id));
      if (candidates.length === 0) {
        return [];
      }
    }

    let selected = fisherYatesShuffle(candidates, rand);

    if (count && count !== "all") {
      const numericCount = Number(count);
      if (Number.isFinite(numericCount) && numericCount > 0 && numericCount < selected.length) {
        selected = selected.slice(0, Math.floor(numericCount));
      }
    }

    return selected.map((item) => shuffleOptions(item, rand));
  }

  /**
   * Scores a completed quiz session with overall, per-module, and wrong-item details.
   * @param {Array<object>} questions
   * @param {Array<number|null>} selectedIndices
   * @returns {{ total: number, correct: number, percent: number, byModule: object, wrongItems: Array<object> }}
   */
  function scoreAnswers(questions, selectedIndices) {
    const list = Array.isArray(questions) ? questions : [];
    const answers = Array.isArray(selectedIndices) ? selectedIndices : [];

    const byModule = {};
    const wrongItems = [];
    let correct = 0;

    for (let i = 0; i < list.length; i += 1) {
      const q = list[i];
      if (!q) {
        continue;
      }
      const correctIdx =
        typeof q.shuffledCorrectIndex === "number"
          ? q.shuffledCorrectIndex
          : q.correctIndex;
      const chosenIdx =
        i < answers.length && answers[i] !== undefined ? answers[i] : null;
      const isCorrect = chosenIdx === correctIdx;

      const modId = q.moduleId || "unknown";
      if (!Object.prototype.hasOwnProperty.call(byModule, modId)) {
        byModule[modId] = {
          shortName: q.moduleShortName || modId,
          total: 0,
          correct: 0,
        };
      }
      byModule[modId].total += 1;

      if (isCorrect) {
        correct += 1;
        byModule[modId].correct += 1;
      } else {
        wrongItems.push({
          question: q,
          selectedIndex: chosenIdx,
        });
      }
    }

    const total = list.length;
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

    return {
      total,
      correct,
      percent,
      byModule,
      wrongItems,
    };
  }

  /**
   * Creates the interactive multiple-choice quiz controller.
   * @param {Element} container
   * @param {object} deps
   * @returns {{ setModule: Function, render: Function }}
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
    let screen = "setup";
    let selectedCount = 10;
    let sessionQuestions = [];
    let selectedIndices = [];
    let currentIndex = 0;
    let locked = false;

    function resetToSetup() {
      screen = "setup";
      sessionQuestions = [];
      selectedIndices = [];
      currentIndex = 0;
      locked = false;
    }

    function setModule(moduleId) {
      selectedModuleId = moduleId || "all";
      resetToSetup();
      render();
    }

    function startSession(wrongOnly) {
      const pool = data.getQuizPool(selectedModuleId);
      const nextSession = buildQuizSession(pool, store, {
        count: selectedCount,
        wrongOnly: Boolean(wrongOnly),
      });
      if (nextSession.length === 0) {
        return;
      }
      sessionQuestions = nextSession;
      selectedIndices = new Array(nextSession.length).fill(null);
      currentIndex = 0;
      locked = false;
      screen = "active";
      render();
    }

    function retryWrongItems(wrongItems) {
      if (!Array.isArray(wrongItems) || wrongItems.length === 0) {
        return;
      }
      const retryPool = wrongItems.map((item) => item.question);
      sessionQuestions = fisherYatesShuffle(retryPool, Math.random).map((q) =>
        shuffleOptions(q, Math.random)
      );
      selectedIndices = new Array(sessionQuestions.length).fill(null);
      currentIndex = 0;
      locked = false;
      screen = "active";
      render();
    }

    function handleOptionSelect(optionIdx) {
      if (locked) {
        return;
      }
      const q = sessionQuestions[currentIndex];
      if (!q) {
        return;
      }
      locked = true;
      selectedIndices[currentIndex] = optionIdx;
      const isCorrect = optionIdx === q.shuffledCorrectIndex;
      store.recordQuizResult(q.id, isCorrect);
      if (onProgressChange) {
        onProgressChange();
      }
      render();
    }

    function renderSetup() {
      const el = dom.el;
      const pool = data.getQuizPool(selectedModuleId);
      const wrongSet = new Set(store.getWrongQuizIds());
      const wrongCount = pool.filter((item) => wrongSet.has(item.id)).length;

      const countChoices = [
        { value: 10, label: "10 kérdés" },
        { value: 20, label: "20 kérdés" },
        { value: "all", label: "Összes (" + pool.length + ")" },
      ];

      return el("section", { className: "card quiz-setup" }, [
        el("h2", { className: "quiz-setup-title", text: "Feleletválasztós teszt beállítása" }),

        el("div", { className: "quiz-setup-stats" }, [
          el("p", {
            className: "quiz-stat-line",
            text: "Elérhető kérdések száma ebben a témakörben: " + pool.length,
          }),
          el("p", {
            className: "quiz-stat-line",
            text: "Korábban elrontott kérdések: " + wrongCount,
          }),
        ]),

        el("div", { className: "quiz-count-section" }, [
          el("span", { className: "quiz-count-label", text: "Kérdésszám:" }),
          el(
            "div",
            { className: "quiz-count-group", role: "group", "aria-label": "Kérdésszám választás" },
            countChoices.map((choice) =>
              el("button", {
                type: "button",
                className:
                  "btn count-btn" + (selectedCount === choice.value ? " is-active" : ""),
                "aria-pressed": selectedCount === choice.value ? "true" : "false",
                text: choice.label,
                onClick: () => {
                  selectedCount = choice.value;
                  render();
                },
              })
            )
          ),
        ]),

        el("div", { className: "quiz-start-actions" }, [
          el("button", {
            type: "button",
            className: "btn btn-primary quiz-start-btn",
            disabled: pool.length === 0,
            text: "Vegyes kvíz indítása",
            onClick: () => {
              startSession(false);
            },
          }),
          el("button", {
            type: "button",
            className: "btn btn-secondary quiz-wrong-btn",
            disabled: wrongCount === 0,
            text: "Csak a korábban elrontottak (" + wrongCount + ")",
            onClick: () => {
              startSession(true);
            },
          }),
        ]),

        wrongCount === 0
          ? el("p", {
              className: "quiz-hint",
              text: "Jelenleg nincs korábban elrontott kérdés ebben a témakörben.",
            })
          : null,
      ]);
    }

    function renderActive() {
      const el = dom.el;
      const q = sessionQuestions[currentIndex];
      if (!q) {
        resetToSetup();
        return renderSetup();
      }

      const chosenIdx = selectedIndices[currentIndex];
      const options = Array.isArray(q.shuffledOptions) ? q.shuffledOptions : [];
      const isLast = currentIndex >= sessionQuestions.length - 1;
      const isCorrectChoice = chosenIdx === q.shuffledCorrectIndex;

      return el("article", { className: "card quiz-active" }, [
        el("header", { className: "quiz-header" }, [
          el("div", { className: "quiz-meta-left" }, [
            el("span", {
              className: "badge module-badge",
              dataset: { module: q.moduleId },
              text: q.moduleShortName || q.moduleId || "",
            }),
            q.topicNumber !== undefined && q.topicNumber !== null
              ? el("span", {
                  className: "badge topic-number-badge",
                  text: q.topicNumber + ". tétel",
                })
              : null,
          ]),
          el("span", {
            className: "quiz-progress",
            text: currentIndex + 1 + " / " + sessionQuestions.length,
          }),
        ]),

        el("h2", { className: "quiz-question", text: q.question }),

        el(
          "div",
          { className: "quiz-options", role: "group", "aria-label": "Válaszlehetőségek" },
          options.map((optText, idx) => {
            const classes = ["btn", "quiz-option"];
            if (locked) {
              if (idx === q.shuffledCorrectIndex) {
                classes.push("is-correct");
              } else if (idx === chosenIdx) {
                classes.push("is-wrong");
              }
              if (idx === chosenIdx) {
                classes.push("is-selected");
              }
            }
            const letter = OPTION_LETTERS[idx] || String(idx + 1);
            return el(
              "button",
              {
                type: "button",
                className: classes.join(" "),
                disabled: locked,
                onClick: () => {
                  handleOptionSelect(idx);
                },
              },
              [
                el("span", { className: "option-letter", text: letter }),
                el("span", { className: "option-text", text: optText }),
              ]
            );
          })
        ),

        locked
          ? el("div", { className: "quiz-feedback" }, [
              el("p", {
                className:
                  "quiz-result-banner " + (isCorrectChoice ? "is-correct" : "is-wrong"),
                role: "status",
                text: isCorrectChoice ? "Helyes válasz!" : "Hibás válasz.",
              }),
              q.explanation
                ? el("p", { className: "quiz-explanation", text: q.explanation })
                : null,
              el("div", { className: "quiz-active-footer" }, [
                onOpenInReader && q.topicId
                  ? el("button", {
                      type: "button",
                      className: "btn btn-link open-reader-btn",
                      text: "Tétel megnyitása az Olvasóban",
                      onClick: () => {
                        onOpenInReader(q.topicId);
                      },
                    })
                  : null,
                el("button", {
                  type: "button",
                  className: "btn btn-primary quiz-next-btn",
                  text: isLast ? "Eredmény megtekintése" : "Következő kérdés →",
                  onClick: () => {
                    if (isLast) {
                      screen = "summary";
                    } else {
                      currentIndex += 1;
                      locked = false;
                    }
                    render();
                  },
                }),
              ]),
            ])
          : null,
      ]);
    }

    function renderSummary() {
      const el = dom.el;
      const result = scoreAnswers(sessionQuestions, selectedIndices);
      const moduleEntries = Object.entries(result.byModule);

      return el("section", { className: "card quiz-summary" }, [
        el("h2", { className: "quiz-summary-title", text: "Kvíz eredménye" }),

        el("p", {
          className: "quiz-score-headline",
          text:
            result.correct +
            " / " +
            result.total +
            " (" +
            result.percent +
            "%)",
        }),

        moduleEntries.length > 0
          ? el("div", { className: "quiz-module-breakdown" }, [
              el("h3", { className: "breakdown-heading", text: "Eredmény modulonként" }),
              el(
                "div",
                { className: "breakdown-pills" },
                moduleEntries.map(([modId, stats]) => {
                  const modPct =
                    stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
                  return el(
                    "div",
                    { className: "breakdown-pill", dataset: { module: modId } },
                    [
                      el("span", {
                        className: "badge module-badge",
                        dataset: { module: modId },
                        text: stats.shortName,
                      }),
                      el("span", {
                        className: "breakdown-score",
                        text: stats.correct + " / " + stats.total + " (" + modPct + "%)",
                      }),
                    ]
                  );
                })
              ),
            ])
          : null,

        result.wrongItems.length === 0
          ? el("p", {
              className: "quiz-perfect-msg",
              text: "Minden kérdésre helyesen válaszoltál!",
            })
          : el("div", { className: "quiz-wrong-review" }, [
              el("h3", {
                className: "wrong-review-heading",
                text: "Elrontott kérdések (" + result.wrongItems.length + ")",
              }),
              el(
                "ul",
                { className: "wrong-items-list" },
                result.wrongItems.map((entry) => {
                  const q = entry.question;
                  const opts = Array.isArray(q.shuffledOptions)
                    ? q.shuffledOptions
                    : q.options || [];
                  const correctIdx =
                    typeof q.shuffledCorrectIndex === "number"
                      ? q.shuffledCorrectIndex
                      : q.correctIndex;
                  const chosenText =
                    entry.selectedIndex !== null &&
                    entry.selectedIndex >= 0 &&
                    entry.selectedIndex < opts.length
                      ? opts[entry.selectedIndex]
                      : "Nincs megjelölve";
                  const correctText =
                    correctIdx >= 0 && correctIdx < opts.length ? opts[correctIdx] : "";

                  return el("li", { className: "wrong-item-card" }, [
                    el("div", { className: "wrong-item-header" }, [
                      el("span", {
                        className: "badge module-badge",
                        dataset: { module: q.moduleId },
                        text: q.moduleShortName || q.moduleId || "",
                      }),
                      el("strong", { className: "wrong-item-question", text: q.question }),
                    ]),
                    el("p", {
                      className: "wrong-item-chosen",
                      text: "A te válaszod: " + chosenText,
                    }),
                    el("p", {
                      className: "wrong-item-correct",
                      text: "Helyes válasz: " + correctText,
                    }),
                    q.explanation
                      ? el("p", { className: "wrong-item-explanation", text: q.explanation })
                      : null,
                    onOpenInReader && q.topicId
                      ? el("button", {
                          type: "button",
                          className: "btn btn-link open-reader-btn",
                          text: "Tétel megnyitása",
                          onClick: () => {
                            onOpenInReader(q.topicId);
                          },
                        })
                      : null,
                  ]);
                })
              ),
            ]),

        el("div", { className: "quiz-summary-actions" }, [
          result.wrongItems.length > 0
            ? el("button", {
                type: "button",
                className: "btn btn-secondary retry-wrong-btn",
                text: "Elrontottak újrapróbálása",
                onClick: () => {
                  retryWrongItems(result.wrongItems);
                },
              })
            : null,
          el("button", {
            type: "button",
            className: "btn btn-primary new-quiz-btn",
            text: "Új kvíz",
            onClick: () => {
              resetToSetup();
              render();
            },
          }),
        ]),
      ]);
    }

    function render() {
      dom.clear(container);
      let body;
      if (screen === "active") {
        body = renderActive();
      } else if (screen === "summary") {
        body = renderSummary();
      } else {
        body = renderSetup();
      }
      container.appendChild(dom.el("div", { className: "quiz-view" }, [body]));
    }

    return {
      setModule,
      render,
    };
  }

  global.VIZSGA_QUIZ = {
    shuffleOptions,
    buildQuizSession,
    scoreAnswers,
    createController,
  };
})(window);
