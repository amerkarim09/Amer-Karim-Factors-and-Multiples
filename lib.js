// Amer Karim Factors and Multiples - the prime factorisation of a whole number, its divisors, how many
// there are and what they add up to, and the highest common factor and lowest common multiple of two
// numbers (no DOM)
(function (root) {
  'use strict';

  function whole(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error((name || 'العدد') + ' لازم يكون رقم');
    if (Math.floor(n) !== n) throw new Error((name || 'العدد') + ' لازم يكون عدد صحيح');
    if (n < 1) throw new Error((name || 'العدد') + ' لازم يكون أكبر من صفر');
    if (n > 1e12) throw new Error((name || 'العدد') + ' أكبر من الحد اللي الأداة بتحسبه');
    return n;
  }

  function isPrime(v) {
    var n = whole(v);
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    for (var d = 3; d * d <= n; d += 2) if (n % d === 0) return false;
    return true;
  }

  function factorise(v) {
    var n = whole(v);
    var out = [];
    var rest = n;
    for (var d = 2; d * d <= rest; d++) {
      if (rest % d !== 0) continue;
      var power = 0;
      while (rest % d === 0) { rest /= d; power++; }
      out.push([d, power]);
    }
    if (rest > 1) out.push([rest, 1]);
    return out;
  }

  function factorString(v) {
    var f = factorise(v);
    if (f.length === 0) return '1';
    return f.map(function (pair) { return pair[1] === 1 ? String(pair[0]) : pair[0] + '^' + pair[1]; }).join(' × ');
  }

  function divisors(v) {
    var f = factorise(v);
    var list = [1];
    f.forEach(function (pair) {
      var base = pair[0], power = pair[1];
      var added = [];
      list.forEach(function (d) {
        var value = d;
        for (var k = 1; k <= power; k++) { value *= base; added.push(value); }
      });
      list = list.concat(added);
    });
    list.sort(function (a, b) { return a - b; });
    return list;
  }

  function divisorCount(v) {
    return factorise(v).reduce(function (total, pair) { return total * (pair[1] + 1); }, 1);
  }

  function divisorSum(v) {
    return factorise(v).reduce(function (total, pair) {
      var sum = 0, term = 1;
      for (var k = 0; k <= pair[1]; k++) { sum += term; term *= pair[0]; }
      return total * sum;
    }, 1);
  }

  function gcd(a, b) {
    var x = whole(a, 'العدد الأول'), y = whole(b, 'العدد التاني');
    while (y !== 0) { var t = y; y = x % y; x = t; }
    return x;
  }

  function lcm(a, b) {
    var x = whole(a, 'العدد الأول'), y = whole(b, 'العدد التاني');
    return x / gcd(x, y) * y;
  }

  function commonFactors(a, b) {
    var g = gcd(a, b);
    return { gcd: g, lcm: lcm(a, b), factors: divisors(g), coprime: g === 1 };
  }

  var api = {
    isPrime: isPrime,
    factorise: factorise,
    factorString: factorString,
    divisors: divisors,
    divisorCount: divisorCount,
    divisorSum: divisorSum,
    gcd: gcd,
    lcm: lcm,
    commonFactors: commonFactors
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.FactorsMultiples = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);