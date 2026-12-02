(function (global) {
  "use strict";

  const DIRECT_STRING_PROPS = new Set([
    "id",
    "type",
    "title",
    "placeholder",
    "value",
    "name",
    "href",
    "src",
    "alt",
  ]);

  const BOOLEAN_PROPS = new Set([
    "disabled",
    "open",
    "checked",
    "selected",
    "readOnly",
    "required",
    "hidden",
  ]);

  function applyAttribute(node, key, val) {
    if (val === undefined || val === null) {
      return;
    }
    if (key === "className") {
      node.className = String(val);
      return;
    }
    if (key === "text") {
      node.textContent = String(val);
      return;
    }
    if (key === "for" || key === "htmlFor") {
      node.htmlFor = String(val);
      return;
    }
    if (key === "dataset" && typeof val === "object") {
      for (const [dataKey, dataVal] of Object.entries(val)) {
        if (dataVal !== undefined && dataVal !== null) {
          node.dataset[dataKey] = String(dataVal);
        }
      }
      return;
    }
    if (key === "attrs" && typeof val === "object") {
      for (const [attrKey, attrVal] of Object.entries(val)) {
        if (attrVal !== undefined && attrVal !== null && attrVal !== false) {
          node.setAttribute(attrKey, attrVal === true ? "" : String(attrVal));
        }
      }
      return;
    }
    if (key.startsWith("on") && key.length > 2 && typeof val === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), val);
      return;
    }
    if (BOOLEAN_PROPS.has(key)) {
      node[key] = Boolean(val);
      return;
    }
    if (DIRECT_STRING_PROPS.has(key)) {
      node[key] = String(val);
      return;
    }
    if (val !== false) {
      node.setAttribute(key, val === true ? "" : String(val));
    }
  }

  function appendChildValue(parent, child) {
    if (child === null || child === undefined || child === false) {
      return;
    }
    if (Array.isArray(child)) {
      for (const item of child) {
        appendChildValue(parent, item);
      }
      return;
    }
    if (typeof child === "string" || typeof child === "number") {
      parent.appendChild(document.createTextNode(String(child)));
      return;
    }
    parent.appendChild(child);
  }

  /**
   * Creates a DOM element with safe attributes, event listeners, and children.
   * Never uses innerHTML.
   * @param {string} tag
   * @param {object} [attrs]
   * @param {*} [children]
   * @returns {Element}
   */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs && typeof attrs === "object") {
      for (const [key, val] of Object.entries(attrs)) {
        applyAttribute(node, key, val);
      }
    }
    if (children !== undefined) {
      appendChildValue(node, children);
    }
    return node;
  }

  /**
   * Removes all child nodes from a DOM node safely.
   * @param {Node} node
   */
  function clear(node) {
    if (!node) {
      return;
    }
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  /**
   * Strips diacritics/accents, lowercases, and trims text for accent-insensitive search.
   * @param {string} str
   * @returns {string}
   */
  function normalizeText(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function renderTable(tableData) {
    const tableChildren = [];
    if (Array.isArray(tableData.headers) && tableData.headers.length > 0) {
      tableChildren.push(
        el(
          "thead",
          null,
          el(
            "tr",
            null,
            tableData.headers.map((header) =>
              el("th", { scope: "col", text: header })
            )
          )
        )
      );
    }
    if (Array.isArray(tableData.rows) && tableData.rows.length > 0) {
      tableChildren.push(
        el(
          "tbody",
          null,
          tableData.rows.map((row) =>
            el(
              "tr",
              null,
              (Array.isArray(row) ? row : []).map((cell) =>
                el("td", { text: cell })
              )
            )
          )
        )
      );
    }
    return el("div", { className: "table-wrap" }, el("table", { className: "section-table" }, tableChildren));
  }

  /**
   * Renders structured topic sections into a DocumentFragment safely via textContent.
   * @param {Array<object>} sections
   * @returns {DocumentFragment}
   */
  function renderSections(sections) {
    const frag = document.createDocumentFragment();
    if (!Array.isArray(sections)) {
      return frag;
    }
    for (const section of sections) {
      if (!section || typeof section !== "object") {
        continue;
      }
      const children = [];
      if (section.heading) {
        children.push(el("h3", { className: "section-heading", text: section.heading }));
      }
      if (Array.isArray(section.paragraphs)) {
        for (const paragraph of section.paragraphs) {
          children.push(el("p", { text: paragraph }));
        }
      }
      if (Array.isArray(section.bullets) && section.bullets.length > 0) {
        children.push(
          el(
            "ul",
            { className: "section-list" },
            section.bullets.map((bullet) => el("li", { text: bullet }))
          )
        );
      }
      if (section.table && typeof section.table === "object") {
        children.push(renderTable(section.table));
      }
      frag.appendChild(el("section", { className: "topic-section" }, children));
    }
    return frag;
  }

  global.VIZSGA_DOM = {
    el,
    clear,
    normalizeText,
    renderSections,
  };
})(window);
