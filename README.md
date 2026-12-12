# Amer Karim — Factors and Multiples

The factors chapter as a working page: the prime factorisation of a whole number, its divisors with how many
there are and what they add up to, whether a number is prime, and the highest common factor and lowest common
multiple of two numbers with the common divisors listed.

Live page: <https://amerkarim09.github.io/Amer-Karim-Factors-and-Multiples/>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **Prime factorisation** by trial division up to the square root, written as `2^3 × 3^2 × 5` and also as
  factors with their exponents.
- **The divisors**, all of them in order, with their count from the exponents and their sum from the geometric
  series of each prime. For 360 that is 24 divisors adding to 1170.
- **Whether a number is prime**, with 1 correctly refused as not prime.
- **HCF and LCM of two numbers** by Euclid's algorithm, with the common divisors listed and a note when the two
  numbers are coprime.
- **A large number still finishes**: 1048576 is `2^20` with 21 divisors, and a prime near a million is found in
  one pass.
- Refusals: zero, a negative number, a fraction, text that is not a number, and anything above 10¹², which is
  where the trial division stops being quick.

## Worked cases

- 360 = 2³ × 3² × 5, with 24 divisors that add to 1170.
- 48 and 180: highest common factor 12, lowest common multiple 720, common divisors 1, 2, 3, 4, 6, 12.
- 97 is prime with divisors 1 and 97 only; 91 is not, since it is 7 × 13.

## What it does not do

No factorisation of very large numbers (above 10¹² it refuses rather than hanging), no Gaussian integers, and no
prime-counting for a range. Everything is exact whole-number arithmetic.

## Why the numbers can be trusted

`lib.js` holds the maths and is loaded by both the page and the suite. The suite checks the factorisations of
360, 97, 1 and 2 and the written form of each, the divisor lists for 12, 97 and 1 and the 24 divisors of 360,
the divisor counts and sums, the prime tests including 1 and 91, the highest common factor and lowest common
multiple of three pairs with the common divisors and the coprime flag, a twenty-power of two and a large prime,
every refusal, and that the file defines its global in a bare context with no module.

```
npm test
```

## Files

- `lib.js` — the maths, no DOM, works in the page and in Node.
- `index.html` — the page, three sections, Arabic labels, numbers isolated left to right.
- `test/factors.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22 and checks the page still loads `lib.js`.

MIT licensed.