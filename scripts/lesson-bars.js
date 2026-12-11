"use strict";

const BANNED = ["ADHD", "jobsim", "JOBSIM", "i-have-adhd", "acs-lesson"];
const OFFICIAL =
  "https://www.gnu.org/software/bash/manual/html_node/Shell-Parameters.html";

function scoreLesson({ lesson, sidebar }) {
  const text = lesson == null ? "" : String(lesson);
  const side = sidebar == null ? "" : String(sidebar);
  const lines = text.split(/\r?\n/);
  const checks = [];

  function add(id, pass) {
    checks.push({ id, pass: Boolean(pass), points: pass ? 1 : 0 });
  }

  const h1 = lines.find((line) => line.startsWith("# "));
  add(
    "h1",
    Boolean(h1) &&
      h1.trim() !== "#" &&
      !h1.includes("LESSON_TITLE") &&
      !/ACS-\d/.test(h1),
  );
  add(
    "goal",
    lines.some((line) => line.includes("GOAL:")),
  );
  add(
    "agenda",
    lines.some((line) => line.startsWith("## ") && line.includes("Agenda")),
  );

  const askAt = text.indexOf("ASK AUDIENCE");
  const answerAt = text.indexOf("<summary>Answer</summary>");
  add("ask", askAt !== -1 && answerAt > askAt && text.includes("<details>"));
  add(
    "activity",
    text.includes("Activity 1") &&
      !text.includes("Hands-on") &&
      !text.includes("Lab I"),
  );

  const resourcesLine = lines.findIndex((line) => line === "## Additional Resources");
  add("resources", resourcesLine !== -1);

  const resourcesAt = text.indexOf("## Additional Resources");
  const authorAt = text.indexOf("## For Curriculum Authors");
  const detailsOpen = authorAt === -1 ? -1 : text.lastIndexOf("<details>", authorAt);
  const detailsClose = authorAt === -1 ? -1 : text.indexOf("</details>", authorAt);
  const closedBefore = authorAt === -1 ? -1 : text.lastIndexOf("</details>", authorAt);
  add(
    "authors",
    resourcesAt !== -1 &&
      authorAt > resourcesAt &&
      detailsOpen !== -1 &&
      detailsOpen < authorAt &&
      closedBefore < detailsOpen &&
      detailsClose > authorAt,
  );
  add(
    "banned",
    BANNED.every((word) => !text.includes(word)),
  );
  add("sidebar", side.includes("lessons/env-vars.md"));
  add(
    "official",
    text.includes(OFFICIAL) &&
      !text.includes("CONCEPT_1") &&
      !text.includes("LESSON_TITLE"),
  );

  const total = checks.reduce((sum, check) => sum + check.points, 0);
  return { total, checks };
}

module.exports = { scoreLesson, OFFICIAL };
