import test from "node:test";
import assert from "node:assert/strict";
import {
  compute,
  defaults,
  resultMarkup,
  resultText,
  calendarFile,
} from "../public/tools/campaign-funnel-planner.mjs";
test("Campaign Funnel Planner generates a printable default result", () => {
  const result = compute(defaults);
  assert.ok(result.headline);
  assert.ok(resultMarkup(result).includes("<h2>"));
  assert.ok(resultText(result).length > 40);
  assert.deepEqual(result, compute(defaults));
  if (result.events) {
    const ics = calendarFile(result.events);
    assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n"));
    assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, result.events.length);
  }
});

test("Known examples and edge cases", () => {
  const result = compute(defaults);
  assert.equal(result.metrics[0].value, 50);
  assert.equal(result.metrics[1].value, 10);
  assert.equal(result.metrics[2].value, "$50.00");
  assert.equal(compute({ ...defaults, visitors: 0 }).metrics[2].value, "No customers in this scenario");
});
