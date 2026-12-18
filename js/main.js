'use strict';

// ===================================================================
// 1. Префіксний і постфіксний інкремент та декремент
// ===================================================================
console.log('=== 1. Інкремент та декремент ===');

let counter = 5;
console.log('Початкове значення counter:', counter); // 5

let result = counter++; // постфікс: спочатку повертає, потім збільшує
console.log(`counter++ -> вираз повернув: ${result}, counter тепер: ${counter}`); // 5, 6

result = ++counter; // префікс: спочатку збільшує, потім повертає
console.log(`++counter -> вираз повернув: ${result}, counter тепер: ${counter}`); // 7, 7

result = counter--; // постфікс: спочатку повертає, потім зменшує
console.log(`counter-- -> вираз повернув: ${result}, counter тепер: ${counter}`); // 7, 6

result = --counter; // префікс: спочатку зменшує, потім повертає
console.log(`--counter -> вираз повернув: ${result}, counter тепер: ${counter}`); // 5, 5

// ===================================================================
// 2. Складене присвоєння
// ===================================================================
console.log('\n=== 2. Складене присвоєння ===');

let value = 20;
console.log('Початкове значення:', value); // 20

value += 5;
console.log('value += 5  ->', value); // 25

value -= 3;
console.log('value -= 3  ->', value); // 22

value *= 2;
console.log('value *= 2  ->', value); // 44

value /= 4;
console.log('value /= 4  ->', value); // 11

value %= 3;
console.log('value %= 3  ->', value); // 2

// ===================================================================
// 3. Об'єкт Math
// ===================================================================
console.log('\n=== 3. Math ===');

const pi = Math.PI;
const rounded = Math.round(89.279);
const power = 3 ** 5;
// Навчальне випадкове число — НЕ для паролів чи токенів
const randomNumber = Math.floor(Math.random() * 11); // 0..10 включно

console.log('Math.PI:', pi, '| збігається з Math.PI:', pi === Math.PI); // true
console.log('Math.round(89.279):', rounded, '| очікується 89:', rounded === 89); // true
console.log('3 ** 5:', power, '| очікується 243:', power === 243); // true
console.log(
  'Випадкове число [0..10]:',
  randomNumber,
  '| у діапазоні:',
  randomNumber >= 0 && randomNumber <= 10 && Number.isInteger(randomNumber),
); // true

// ===================================================================
// 4. Нормалізація рядка
// ===================================================================
console.log('\n=== 4. Рядки ===');

const rawString = '   I love JavaScript. JavaScript is fun!   ';
console.log(`Початковий рядок: "${rawString}"`);

const trimmed = rawString.trim();
console.log(`Після trim(): "${trimmed}"`);

const searchWord = 'JavaScript';
const index = trimmed.indexOf(searchWord);
console.log(`Індекс "${searchWord}":`, index); // 7

const hasWord = trimmed.includes(searchWord);
console.log(`Чи містить "${searchWord}":`, hasWord); // true

const replaced = trimmed.replaceAll('JavaScript', 'JS');
console.log(`Після replaceAll(): "${replaced}"`); // I love JS. JS is fun!

const finalMessage = `Фінальне повідомлення: "${replaced}" (довжина: ${replaced.length})`;
console.log(finalMessage);

// ===================================================================
// 5. Значення за замовчуванням: || та ??
// ===================================================================
console.log('\n=== 5. || та ?? ===');

const orResult = 0 || 10;
const nullishResult = 0 ?? 10;

console.log('0 || 10 ->', orResult); // 10 (0 — falsy)
console.log('0 ?? 10 ->', nullishResult); // 0 (0 не null/undefined)

// ===================================================================
// 6. Функції з base.zip
// ===================================================================
console.log('\n=== 6. Функції ===');

/*
 * Реалізувати getRandomInt(min, max) для цілих меж min <= max.
 * Результат – випадкове ціле число, включно з обома межами.
 * Math.random() не повертає 1, тому використовуємо Math.floor, не Math.round.
 * Навчальна функція — не для паролів чи токенів.
 */
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/*
 * Реалізувати greetByName(msg, name).
 * Результат поєднує повідомлення та ім'я через кому і пробіл.
 */
function greetByName(msg, name) {
  return `${msg}, ${name}`;
}

/*
 * Реалізувати sumBigIntegers(numStr1, numStr2).
 * Аргументи – десяткові рядки; результат – сума типу BigInt.
 */
function sumBigIntegers(numStr1, numStr2) {
  return BigInt(numStr1) + BigInt(numStr2);
}

// --- getRandomInt: кілька викликів для 1..10, 40..50 і 1..100 ---
const ranges = [
  [1, 10],
  [40, 50],
  [1, 100],
];

for (const [min, max] of ranges) {
  const samples = [];
  let allInRange = true;

  for (let i = 0; i < 1000; i++) {
    const n = getRandomInt(min, max);
    if (i < 5) samples.push(n);
    if (!Number.isInteger(n) || n < min || n > max) allInRange = false;
  }

  console.log(
    `getRandomInt(${min}, ${max}) -> ${samples.join(', ')} | очікується ціле ${min}..${max}, 1000 викликів у діапазоні:`,
    allInRange,
  ); // true
}

// --- greetByName ---
const greeting = greetByName('Hi', 'John');
console.log(`greetByName('Hi', 'John') -> '${greeting}' | очікується 'Hi, John':`, greeting === 'Hi, John'); // true

// --- sumBigIntegers ---
const bigSum = sumBigIntegers('9007199254740991', '9007199254740991');
console.log(
  `sumBigIntegers('9007199254740991', '9007199254740991') -> ${bigSum}n | очікується 18014398509481982n:`,
  bigSum === 18014398509481982n,
); // true
console.log('typeof результату:', typeof bigSum); // bigint
