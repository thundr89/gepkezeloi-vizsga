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

  function defaultNormalize(str) {
    if (global.VIZSGA_DOM && typeof global.VIZSGA_DOM.normalizeText === "function") {
      return global.VIZSGA_DOM.normalizeText(str);
    }
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function stringMatches(value, needle, norm) {
    if (value === null || value === undefined || value === "") {
      return false;
    }
    return norm(value).includes(needle);
  }

  function arrayMatches(list, needle, norm) {
    if (!Array.isArray(list)) {
      return false;
    }
    for (const item of list) {
      if (stringMatches(item, needle, norm)) {
        return true;
      }
    }
    return false;
  }

  function sectionMatches(section, needle, norm) {
    if (!section || typeof section !== "object") {
      return false;
    }
    if (stringMatches(section.heading, needle, norm)) {
      return true;
    }
    if (arrayMatches(section.paragraphs, needle, norm)) {
      return true;
    }
    if (arrayMatches(section.bullets, needle, norm)) {
      return true;
    }
    if (section.table && typeof section.table === "object") {
      if (arrayMatches(section.table.headers, needle, norm)) {
        return true;
      }
      if (Array.isArray(section.table.rows)) {
        for (const row of section.table.rows) {
          if (arrayMatches(row, needle, norm)) {
            return true;
          }
        }
      }
    }
    return false;
  }

  function topicMatches(topic, needle, norm) {
    if (!topic || typeof topic !== "object") {
      return false;
    }
    if (stringMatches(topic.title, needle, norm)) {
      return true;
    }
    if (arrayMatches(topic.subQuestions, needle, norm)) {
      return true;
    }
    if (arrayMatches(topic.keyPoints, needle, norm)) {
      return true;
    }
    if (Array.isArray(topic.sections)) {
      for (const section of topic.sections) {
        if (sectionMatches(section, needle, norm)) {
          return true;
        }
      }
    }
    return false;
  }

  /**
   * Filters topics using accent-insensitive matching across title, subQuestions,
   * keyPoints, and structured sections (including tables).
   * @param {Array<object>} topics
   * @param {string} query
   * @param {Function} [normalizeText]
   * @returns {Array<object>}
   */
  function filterTopics(topics, query, normalizeText) {
    if (!Array.isArray(topics) || topics.length === 0) {
      return [];
    }
    const norm = typeof normalizeText === "function" ? normalizeText : defaultNormalize;
    const needle = norm(query);
    if (!query || !needle) {
      return topics.slice();
    }
    return topics.filter((topic) => topicMatches(topic, needle, norm));
  }

  /**
   * Creates the searchable reader view controller.
   * @param {Element} container
   * @param {object} deps
   * @returns {{ setModule: Function, render: Function, focusTopic: Function }}
   */
  function createController(container, deps) {
    const dom = global.VIZSGA_DOM;
    const data = deps.data;
    const store = deps.store;

    let selectedModuleId = "all";
    let query = "";
    const openIds = new Set();
    let highlightedTopicId = null;
    let highlightTimerId = null;

    let searchInput = null;
    let counterNode = null;
    let listContainer = null;
    const detailsById = new Map();

    function getCurrentModuleTopics() {
      return data.getTopicsByModule(selectedModuleId);
    }

    function setModule(moduleId) {
      selectedModuleId = moduleId || "all";
      render();
    }

    function clearSearch() {
      query = "";
      if (searchInput) {
        searchInput.value = "";
      }
      renderList();
    }

    function renderTopicDetails(topic) {
      const el = dom.el;
      const rating = store && typeof store.getRating === "function" ? store.getRating(topic.id) : null;
      const ratingMeta = getRatingMeta(rating);
      const subQuestions = Array.isArray(topic.subQuestions) ? topic.subQuestions : [];
      const keyPoints = Array.isArray(topic.keyPoints) ? topic.keyPoints : [];
      const isHighlighted = highlightedTopicId === topic.id;

      const detailsEl = el(
        "details",
        {
          className: "reader-topic" + (isHighlighted ? " is-highlighted" : ""),
          dataset: { topicId: topic.id },
          open: openIds.has(topic.id),
          onToggle: (evt) => {
            const target = evt && evt.target ? evt.target : detailsEl;
            if (target.open) {
              openIds.add(topic.id);
            } else {
              openIds.delete(topic.id);
            }
          },
        },
        [
          el("summary", { className: "reader-topic-summary" }, [
            el("span", {
              className: "badge module-badge",
              dataset: { module: topic.moduleId },
              text: topic.moduleShortName || topic.moduleId || "",
            }),
            topic.number !== undefined && topic.number !== null
              ? el("span", {
                  className: "reader-topic-number",
                  text: topic.number + ". tétel",
                })
              : null,
            el("span", { className: "reader-topic-title", text: topic.title }),
            el("span", {
              className: "badge rating-badge " + ratingMeta.className,
              text: ratingMeta.label,
            }),
          ]),
          el("div", { className: "reader-topic-body" }, [
            subQuestions.length > 0
              ? el("div", { className: "reader-subquestions" }, [
                  el("h4", { className: "subquestions-heading", text: "Szóbeli alkérdések" }),
                  el(
                    "ul",
                    { className: "subquestions-list" },
                    subQuestions.map((sq) => el("li", { text: sq }))
                  ),
                ])
              : null,
            keyPoints.length > 0
              ? el("div", { className: "keypoints-box" }, [
                  el("h4", { className: "keypoints-heading", text: "Kulcspontok" }),
                  el(
                    "ul",
                    { className: "keypoints-list" },
                    keyPoints.map((kp) => el("li", { text: kp }))
                  ),
                ])
              : null,
            el("div", { className: "reader-sections" }, [
              dom.renderSections(topic.sections),
            ]),
          ]),
        ]
      );

      detailsById.set(topic.id, detailsEl);
      return detailsEl;
    }

    function renderList() {
      if (!listContainer) {
        return;
      }
      const el = dom.el;
      const allTopics = getCurrentModuleTopics();
      const filtered = filterTopics(allTopics, query, dom.normalizeText);

      if (counterNode) {
        counterNode.textContent = filtered.length + " / " + allTopics.length + " tétel";
      }

      dom.clear(listContainer);
      detailsById.clear();

      if (filtered.length === 0) {
        const hasQuery = Boolean(dom.normalizeText(query));
        listContainer.appendChild(
          el("div", { className: "empty-state reader-empty" }, [
            el("p", {
              className: "empty-state-message",
              text: hasQuery
                ? 'Nincs találat a(z) "' + query + '" keresésre.'
                : "Nincs megjeleníthető tétel ebben a témakörben.",
            }),
            hasQuery
              ? el("button", {
                  type: "button",
                  className: "btn btn-primary",
                  text: "Keresés törlése",
                  onClick: clearSearch,
                })
              : null,
          ])
        );
        return;
      }

      for (const topic of filtered) {
        listContainer.appendChild(renderTopicDetails(topic));
      }
    }

    function expandAll() {
      for (const [topicId, detailsEl] of detailsById.entries()) {
        openIds.add(topicId);
        detailsEl.open = true;
      }
    }

    function collapseAll() {
      for (const [topicId, detailsEl] of detailsById.entries()) {
        openIds.delete(topicId);
        detailsEl.open = false;
      }
    }

    function render() {
      const el = dom.el;
      dom.clear(container);

      searchInput = el("input", {
        type: "search",
        className: "reader-search-input",
        placeholder: "Keresés a tételekben (pl. tűzoltó, hidraulika, sebesség)...",
        "aria-label": "Keresés a tételekben",
        value: query,
        onInput: (evt) => {
          query = evt && evt.target ? String(evt.target.value || "") : "";
          renderList();
        },
      });

      counterNode = el("span", {
        className: "reader-match-counter",
        role: "status",
        text: "",
      });

      const toolbar = el("div", { className: "view-toolbar reader-toolbar" }, [
        el("div", { className: "reader-search-wrap" }, [searchInput, counterNode]),
        el("div", { className: "toolbar-group reader-actions" }, [
          el("button", {
            type: "button",
            className: "btn btn-secondary",
            text: "Összes kinyitása",
            onClick: expandAll,
          }),
          el("button", {
            type: "button",
            className: "btn btn-secondary",
            text: "Összes becsukása",
            onClick: collapseAll,
          }),
          el("button", {
            type: "button",
            className: "btn btn-secondary print-btn",
            text: "Nyomtatás",
            onClick: () => {
              if (typeof global.print === "function") {
                global.print();
              }
            },
          }),
        ]),
      ]);

      listContainer = el("div", { className: "reader-topic-list" });
      container.appendChild(el("div", { className: "reader-view" }, [toolbar, listContainer]));

      renderList();
    }

    function focusTopic(topicId) {
      if (!topicId) {
        return false;
      }

      const currentTopics = getCurrentModuleTopics();
      const inCurrentModule = currentTopics.some((t) => t && t.id === topicId);
      if (!inCurrentModule) {
        const existsAnywhere = data.findTopicById(topicId);
        if (!existsAnywhere) {
          return false;
        }
        selectedModuleId = "all";
      }

      const moduleTopics = getCurrentModuleTopics();
      const visibleNow = filterTopics(moduleTopics, query, dom.normalizeText).some(
        (t) => t && t.id === topicId
      );
      if (!visibleNow) {
        query = "";
      }

      openIds.add(topicId);
      highlightedTopicId = topicId;

      if (!listContainer || !inCurrentModule) {
        render();
      } else {
        if (searchInput && !visibleNow) {
          searchInput.value = "";
        }
        renderList();
      }

      const targetEl = detailsById.get(topicId);
      if (!targetEl) {
        return false;
      }

      targetEl.open = true;
      if (targetEl.classList && typeof targetEl.classList.add === "function") {
        targetEl.classList.add("is-highlighted");
      }
      if (typeof targetEl.scrollIntoView === "function") {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      if (highlightTimerId !== null && typeof clearTimeout === "function") {
        clearTimeout(highlightTimerId);
      }
      if (typeof setTimeout === "function") {
        highlightTimerId = setTimeout(() => {
          highlightedTopicId = null;
          if (targetEl.classList && typeof targetEl.classList.remove === "function") {
            targetEl.classList.remove("is-highlighted");
          }
          const currentEl = detailsById.get(topicId);
          if (
            currentEl &&
            currentEl !== targetEl &&
            currentEl.classList &&
            typeof currentEl.classList.remove === "function"
          ) {
            currentEl.classList.remove("is-highlighted");
          }
          highlightTimerId = null;
        }, 2200);
      }

      return true;
    }

    return {
      setModule,
      render,
      focusTopic,
    };
  }

  global.VIZSGA_READER = {
    filterTopics,
    createController,
  };
})(window);
