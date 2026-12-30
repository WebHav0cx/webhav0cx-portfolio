import { test } from "node:test";
import assert from "node:assert/strict";
import { birthdayYear } from "../lib/birthday.ts";

test("celebrates only January 3, using Nigeria time", () => {
  assert.equal(birthdayYear(new Date("2027-01-02T22:59:59Z")), "");
  assert.equal(birthdayYear(new Date("2027-01-02T23:00:00Z")), "2027");
  assert.equal(birthdayYear(new Date("2027-01-03T22:59:59Z")), "2027");
  assert.equal(birthdayYear(new Date("2027-01-03T23:00:00Z")), "");
});

test("recurs in future years without a configured birth year", () => {
  for (const year of [2028, 2029, 2030, 2040]) {
    assert.equal(
      birthdayYear(new Date(`${year}-01-03T12:00:00Z`)),
      String(year),
    );
  }
});

test("does not appear on other dates", () => {
  for (const date of ["2027-01-01", "2027-01-04", "2028-02-29", "2027-12-30"]) {
    assert.equal(birthdayYear(new Date(`${date}T12:00:00Z`)), "");
  }
});
