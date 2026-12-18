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

/**
 * Повертає випадкове ціле число в діапазоні [min, max] включно.
 * Навчальна функція — не для криптографії.
 */
function getRandomInt(min, max) {
  const low = Math.ceil(Math.min(min, max));
  const high = Math.floor(Math.max(min, max));
  return Math.floor(Math.random() * (high - low + 1)) + low;
}

/**
 * Формує привітання з повідомлення та імені.
 */
function greetByName(msg, name) {
  return `${msg}, ${name}!`;
}

/**
 * Додає два десяткові рядки через BigInt і повертає результат рядком.
 */
function sumBigIntegers(a, b) {
  return (BigInt(a) + BigInt(b)).toString();
}

// --- getRandomInt ---
const rand1 = getRandomInt(1, 6);
console.log('getRandomInt(1, 6) ->', rand1, '| очікується 1..6:', rand1 >= 1 && rand1 <= 6); // true

const rand2 = getRandomInt(5, 5);
console.log('getRandomInt(5, 5) ->', rand2, '| очікується 5:', rand2 === 5); // true

// Перевірка діапазону на 1000 викликах
let allInRange = true;
for (let i = 0; i < 1000; i++) {
  const n = getRandomInt(0, 10);
  if (n < 0 || n > 10 || !Number.isInteger(n)) {
    allInRange = false;
    break;
  }
}
console.log('getRandomInt(0, 10) x1000 — усі в діапазоні:', allInRange); // true

// --- greetByName ---
const greeting1 = greetByName('Привіт', 'Олена');
console.log(greeting1, '| очікується "Привіт, Олена!":', greeting1 === 'Привіт, Олена!'); // true

const greeting2 = greetByName('Hello', 'John');
console.log(greeting2, '| очікується "Hello, John!":', greeting2 === 'Hello, John!'); // true

// --- sumBigIntegers ---
const big1 = sumBigIntegers('9007199254740993', '1');
console.log(
  "sumBigIntegers('9007199254740993', '1') ->",
  big1,
  '| очікується 9007199254740994:',
  big1 === '9007199254740994',
); // true

const big2 = sumBigIntegers('123456789012345678901234567890', '987654321098765432109876543210');
console.log(
  'sumBigIntegers(30-значні числа) ->',
  big2,
  '| очікується 1111111110111111111011111111100:',
  big2 === '1111111110111111111011111111100',
); // true
