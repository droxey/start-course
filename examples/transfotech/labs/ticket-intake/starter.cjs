"use strict";

function normalizeTicket(input) {
  if (input === null || typeof input !== "object" || Array.isArray(input)) return null;
  // Guard both fields before using string methods.
  // Trim title, trim and lowercase priority, reject invalid values.
  // Return a new object that contains title and priority only.
  return null;
}
module.exports = { normalizeTicket };
