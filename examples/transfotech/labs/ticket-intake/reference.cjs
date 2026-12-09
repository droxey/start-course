"use strict";

function normalizeTicket(input) {
  if (input === null || typeof input !== "object" || Array.isArray(input)) return null;
  if (typeof input.title !== "string" || typeof input.priority !== "string") return null;
  const title = input.title.trim();
  const priority = input.priority.trim().toLowerCase();
  if (!title || !["low", "medium", "high"].includes(priority)) return null;
  return { title, priority };
}
function normalizeBatch(inputs) {
  const accepted = [], rejected = [];
  inputs.forEach((ticket,i) => {
    const result = normalizeTicket(ticket);
    if (result === null) rejected.push(i); else accepted.push(result);
  });
  return { accepted, rejected };
}
module.exports = { normalizeTicket, normalizeBatch };
