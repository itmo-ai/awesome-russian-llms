const SECTION_IDS = {
  "Общая хронология моделей": "timeline",
  "Бигтех": "bigtech",
  "Академические организации, независимые разработчики и небольшие компании": "academic",
  "Бенчмарки и датасеты на русском": "benchmarks",
};

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatInline(raw) {
  // Preserve <br/> line breaks used inside README table cells before escaping HTML.
  const brToken = "\u0000BR\u0000";
  let html = escapeHtml(raw.replace(/<br\s*\/?>/gi, brToken));
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  );
  return html.replaceAll(brToken, "<br>");
}

function splitTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function renderTable(lines) {
  const headers = splitTableRow(lines[0]);
  const rows = lines.slice(2).map(splitTableRow);
  const thead = `<thead><tr>${headers.map((h) => `<th>${formatInline(h)}</th>`).join("")}</tr></thead>`;
  const tbody = `<tbody>${rows
    .map((cells) => `<tr>${cells.map((c) => `<td>${formatInline(c)}</td>`).join("")}</tr>`)
    .join("")}</tbody>`;
  return `<div class="table-wrap"><table>${thead}${tbody}</table></div>`;
}

function renderMarkdown(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith("<picture>")) {
      const block = [];
      while (i < lines.length) {
        // Keep the page strictly light-mode even when OS prefers dark scheme.
        if (!lines[i].includes("prefers-color-scheme: dark")) {
          block.push(lines[i]);
        }
        if (lines[i].includes("</picture>")) {
          i += 1;
          break;
        }
        i += 1;
      }
      out.push(block.join("\n"));
      continue;
    }

    if (
      trimmed.startsWith("<details>") ||
      trimmed.startsWith("</details>") ||
      trimmed.startsWith("<summary>")
    ) {
      out.push(trimmed);
      i += 1;
      continue;
    }

    const heading = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = SECTION_IDS[text];
      const attr = id ? ` id="${id}"` : "";
      out.push(`<h${level}${attr}>${formatInline(text)}</h${level}>`);
      i += 1;
      continue;
    }

    if (
      trimmed.startsWith("|") &&
      i + 1 < lines.length &&
      /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())
    ) {
      const tableLines = [lines[i], lines[i + 1]];
      i += 2;
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i]);
        i += 1;
      }
      out.push(renderTable(tableLines));
      continue;
    }

    const para = [];
    do {
      para.push(lines[i].trim());
      i += 1;
    } while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,3}\s|<picture>|<details>|<\/details>|<summary>|\|)/.test(lines[i].trim())
    );
    out.push(`<p>${formatInline(para.join(" "))}</p>`);
  }

  return out.join("\n");
}

function typeHeading(el) {
  const text = el.textContent.trim();
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  cursor.setAttribute("aria-hidden", "true");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.appendChild(cursor);
    return;
  }

  const textNode = document.createTextNode("");
  el.textContent = "";
  el.append(textNode, cursor);

  let idx = 0;
  const timer = setInterval(() => {
    idx += 1;
    textNode.data = text.slice(0, idx);
    if (idx >= text.length) {
      clearInterval(timer);
    }
  }, 18);
}

async function init() {
  const container = document.getElementById("content");
  try {
    const res = await fetch("./README.md");
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const md = await res.text();
    container.innerHTML = renderMarkdown(md);

    const h1 = container.querySelector("h1");
    if (h1) {
      typeHeading(h1);
    }
  } catch (err) {
    container.innerHTML =
      '<p>Не удалось загрузить <a href="README.md">README.md</a>. Откройте сайт через HTTP-сервер или перейдите к исходному файлу.</p>';
  }
}

init();
