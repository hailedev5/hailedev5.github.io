/**
 * Birthdate derived from Hailemariam Tesfaye being 13 years old on December 21, 2026
 * with birthday occurring annually on September 19 (September 19, 2013).
 */
const BIRTH_YEAR = 2013;
const BIRTH_MONTH_INDEX = 8; // September (0-indexed)
const BIRTH_DAY = 19;

export function getCurrentAge(now: Date = new Date()): number {
  const year = now.getFullYear();
  const month = now.getMonth();
  const day = now.getDate();

  let age = year - BIRTH_YEAR;
  const hasHadBirthdayThisYear =
    month > BIRTH_MONTH_INDEX || (month === BIRTH_MONTH_INDEX && day >= BIRTH_DAY);

  if (!hasHadBirthdayThisYear) {
    age -= 1;
  }

  return age;
}
