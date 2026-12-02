(function (global) {
  "use strict";

  const STORAGE_KEY = "gepkezeloi_vizsga_progress_v1";
  const VALID_RATINGS = Object.freeze(["known", "partial", "unknown"]);

  function createEmptyState() {
    return {
      topicRatings: Object.create(null),
      wrongQuizIds: [],
      quizHistory: {
        answered: 0,
        correct: 0,
      },
    };
  }

  function cloneState(state) {
    const ratingsCopy = {};
    for (const [k, v] of Object.entries(state.topicRatings)) {
      ratingsCopy[k] = v;
    }
    return {
      topicRatings: ratingsCopy,
      wrongQuizIds: state.wrongQuizIds.slice(),
      quizHistory: {
        answered: state.quizHistory.answered,
        correct: state.quizHistory.correct,
      },
    };
  }

  function sanitizeState(raw) {
    const clean = createEmptyState();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return clean;
    }

    if (raw.topicRatings && typeof raw.topicRatings === "object" && !Array.isArray(raw.topicRatings)) {
      for (const [topicId, rating] of Object.entries(raw.topicRatings)) {
        if (typeof topicId === "string" && topicId && VALID_RATINGS.includes(rating)) {
          clean.topicRatings[topicId] = rating;
        }
      }
    }

    if (Array.isArray(raw.wrongQuizIds)) {
      const seen = new Set();
      for (const id of raw.wrongQuizIds) {
        if (typeof id === "string" && id && !seen.has(id)) {
          seen.add(id);
          clean.wrongQuizIds.push(id);
        }
      }
    }

    if (raw.quizHistory && typeof raw.quizHistory === "object" && !Array.isArray(raw.quizHistory)) {
      const answered = Number(raw.quizHistory.answered);
      const correct = Number(raw.quizHistory.correct);
      clean.quizHistory.answered = Number.isInteger(answered) && answered >= 0 ? answered : 0;
      clean.quizHistory.correct = Number.isInteger(correct) && correct >= 0 ? correct : 0;
    }

    return clean;
  }

  function resolveBackend(backend) {
    if (backend !== undefined) {
      return backend;
    }
    try {
      return global.localStorage || null;
    } catch (_err) {
      return null;
    }
  }

  function probeBackend(backend) {
    if (
      !backend ||
      typeof backend.getItem !== "function" ||
      typeof backend.setItem !== "function" ||
      typeof backend.removeItem !== "function"
    ) {
      return false;
    }
    const probeKey = STORAGE_KEY + "__probe__";
    try {
      backend.setItem(probeKey, "1");
      const readBack = backend.getItem(probeKey);
      backend.removeItem(probeKey);
      return readBack === "1";
    } catch (_err) {
      return false;
    }
  }

  /**
   * Creates a progress store backed by a Storage-like object or in-memory fallback.
   * @param {Storage|null} [backend]
   */
  function createStore(backend) {
    const resolvedBackend = resolveBackend(backend);
    let persistent = probeBackend(resolvedBackend);
    let state = createEmptyState();

    function readFromBackend() {
      const raw = resolvedBackend.getItem(STORAGE_KEY);
      if (raw === null || raw === undefined || raw === "") {
        return createEmptyState();
      }
      try {
        return sanitizeState(JSON.parse(raw));
      } catch (_parseErr) {
        return createEmptyState();
      }
    }

    if (persistent) {
      try {
        state = readFromBackend();
      } catch (_readErr) {
        persistent = false;
        state = createEmptyState();
      }
    }

    function persist() {
      if (!persistent) {
        return false;
      }
      try {
        resolvedBackend.setItem(STORAGE_KEY, JSON.stringify(cloneState(state)));
        return true;
      } catch (_writeErr) {
        persistent = false;
        return false;
      }
    }

    function isPersistent() {
      return persistent;
    }

    function load() {
      if (persistent) {
        try {
          state = readFromBackend();
        } catch (_readErr) {
          persistent = false;
        }
      }
      return cloneState(state);
    }

    function getRating(topicId) {
      if (!topicId || !Object.prototype.hasOwnProperty.call(state.topicRatings, topicId)) {
        return null;
      }
      return state.topicRatings[topicId];
    }

    function setRating(topicId, rating) {
      if (!topicId || typeof topicId !== "string") {
        return;
      }
      if (rating === null) {
        delete state.topicRatings[topicId];
        persist();
        return;
      }
      if (VALID_RATINGS.includes(rating)) {
        state.topicRatings[topicId] = rating;
        persist();
      }
    }

    function getWrongQuizIds() {
      return state.wrongQuizIds.slice();
    }

    function recordQuizResult(quizId, isCorrect) {
      if (!quizId || typeof quizId !== "string") {
        return;
      }
      state.quizHistory.answered += 1;
      if (isCorrect) {
        state.quizHistory.correct += 1;
        state.wrongQuizIds = state.wrongQuizIds.filter((id) => id !== quizId);
      } else if (!state.wrongQuizIds.includes(quizId)) {
        state.wrongQuizIds.push(quizId);
      }
      persist();
    }

    function getStats(topicIds) {
      const stats = {
        total: 0,
        known: 0,
        partial: 0,
        unknown: 0,
        unseen: 0,
      };
      if (!Array.isArray(topicIds)) {
        return stats;
      }
      stats.total = topicIds.length;
      for (const topicId of topicIds) {
        const rating = getRating(topicId);
        if (rating === "known") {
          stats.known += 1;
        } else if (rating === "partial") {
          stats.partial += 1;
        } else if (rating === "unknown") {
          stats.unknown += 1;
        } else {
          stats.unseen += 1;
        }
      }
      return stats;
    }

    function reset() {
      state = createEmptyState();
      if (persistent) {
        try {
          resolvedBackend.removeItem(STORAGE_KEY);
        } catch (_err) {
          persistent = false;
        }
      }
    }

    return {
      isPersistent,
      load,
      getRating,
      setRating,
      getWrongQuizIds,
      recordQuizResult,
      getStats,
      reset,
    };
  }

  global.VIZSGA_STORAGE = {
    STORAGE_KEY,
    VALID_RATINGS,
    createStore,
    defaultStore: createStore(),
  };
})(window);
