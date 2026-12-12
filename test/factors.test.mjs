import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const F = require("../lib.js");

test("the prime factorisation of a number", () => {
  assert.deepEqual(F.factorise(360), [[2, 3], [3, 2], [5, 1]]);
  assert.deepEqual(F.factorise(97), [[97, 1]]);
  assert.deepEqual(F.factorise(1), []);
  assert.deepEqual(F.factorise(2), [[2, 1]]);
  assert.equal(F.factorString(360), "2^3 × 3^2 × 5");
  assert.equal(F.factorString(97), "97");
  assert.equal(F.factorString(1), "1");
});

test("the divisors of a number", () => {
  assert.deepEqual(F.divisors(12), [1, 2, 3, 4, 6, 12]);
  assert.deepEqual(F.divisors(97), [1, 97]);
  assert.deepEqual(F.divisors(1), [1]);
  assert.equal(F.divisors(360).length, 24);
});

test("how many divisors and what they add up to", () => {
  assert.equal(F.divisorCount(360), 24);
  assert.equal(F.divisorSum(360), 1170);
  assert.equal(F.divisorCount(97), 2);
  assert.equal(F.divisorSum(97), 98);
  assert.equal(F.divisorSum(12), 28);
});

test("prime or not", () => {
  assert.equal(F.isPrime(2), true);
  assert.equal(F.isPrime(97), true);
  assert.equal(F.isPrime(91), false);
  assert.equal(F.isPrime(1), false);
  assert.equal(F.isPrime(360), false);
});

test("the highest common factor and the lowest common multiple", () => {
  assert.equal(F.gcd(48, 180), 12);
  assert.equal(F.lcm(48, 180), 720);
  assert.equal(F.gcd(97, 100), 1);
  assert.equal(F.lcm(7, 13), 91);
  const c = F.commonFactors(48, 180);
  assert.equal(c.gcd, 12);
  assert.equal(c.lcm, 720);
  assert.deepEqual(c.factors, [1, 2, 3, 4, 6, 12]);
  assert.equal(c.coprime, false);
  assert.equal(F.commonFactors(9, 28).coprime, true);
});

test("a large number still factorises quickly", () => {
  assert.equal(F.factorString(999983), "999983");
  assert.equal(F.factorString(1048576), "2^20");
  assert.equal(F.divisorCount(1048576), 21);
});

test("what it refuses", () => {
  assert.throws(() => F.factorise(0), /أكبر من صفر/);
  assert.throws(() => F.factorise(-5), /أكبر من صفر/);
  assert.throws(() => F.factorise(2.5), /عدد صحيح/);
  assert.throws(() => F.factorise("abc"), /لازم يكون رقم/);
  assert.throws(() => F.gcd(0, 5), /أكبر من صفر/);
  assert.throws(() => F.factorise(2e13), /أكبر من الحد/);
});

test("the file defines the global for a bare page with no module", () => {
  const code = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const box = { Math: Math, Number: Number, String: String, isFinite: isFinite };
  box.globalThis = box;
  vm.createContext(box);
  vm.runInContext(code, box);
  assert.equal(typeof box.FactorsMultiples.gcd, "function");
  assert.equal(box.FactorsMultiples.gcd(48, 180), 12);
  assert.equal(box.FactorsMultiples.factorString(360), "2^3 × 3^2 × 5");
});