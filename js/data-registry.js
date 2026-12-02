(function (global) {
  "use strict";

  const modules = [];

  function enrichTopic(mod, topic) {
    return {
      ...topic,
      moduleId: mod.id,
      moduleShortName: mod.shortName,
      moduleName: mod.name,
    };
  }

  /**
   * Registers a curriculum module, replacing any existing entry with the same id.
   * @param {object} mod
   */
  function registerModule(mod) {
    if (!mod || !mod.id) {
      return;
    }
    const existingIndex = modules.findIndex((item) => item.id === mod.id);
    if (existingIndex !== -1) {
      modules[existingIndex] = mod;
    } else {
      modules.push(mod);
    }
  }

  /**
   * Returns all topics across registered modules, enriched with module metadata.
   * @returns {Array<object>}
   */
  function getAllTopics() {
    return getTopicsByModule("all");
  }

  /**
   * Returns topics for a specific module id, or all topics if omitted / "all".
   * @param {string} [moduleId]
   * @returns {Array<object>}
   */
  function getTopicsByModule(moduleId) {
    const includeAll = !moduleId || moduleId === "all";
    const result = [];
    for (const mod of modules) {
      if (!includeAll && mod.id !== moduleId) {
        continue;
      }
      const topics = Array.isArray(mod.topics) ? mod.topics : [];
      for (const topic of topics) {
        result.push(enrichTopic(mod, topic));
      }
    }
    return result;
  }

  /**
   * Returns flattened quiz questions for a module id (or all modules).
   * @param {string} [moduleId]
   * @returns {Array<object>}
   */
  function getQuizPool(moduleId) {
    const topics = getTopicsByModule(moduleId);
    const pool = [];
    for (const topic of topics) {
      const quiz = Array.isArray(topic.quiz) ? topic.quiz : [];
      for (const q of quiz) {
        pool.push({
          ...q,
          topicId: topic.id,
          topicNumber: topic.number,
          topicTitle: topic.title,
          moduleId: topic.moduleId,
          moduleShortName: topic.moduleShortName,
        });
      }
    }
    return pool;
  }

  /**
   * Finds a single enriched topic by its id, or returns null.
   * @param {string} topicId
   * @returns {object|null}
   */
  function findTopicById(topicId) {
    if (!topicId) {
      return null;
    }
    for (const mod of modules) {
      const topics = Array.isArray(mod.topics) ? mod.topics : [];
      for (const topic of topics) {
        if (topic.id === topicId) {
          return enrichTopic(mod, topic);
        }
      }
    }
    return null;
  }

  global.VIZSGA_DATA = {
    modules,
    registerModule,
    getAllTopics,
    getTopicsByModule,
    getQuizPool,
    findTopicById,
  };
})(window);
