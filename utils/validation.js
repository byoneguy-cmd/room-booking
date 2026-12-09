// Қосымша тапсырма: брондау деректерін толық валидациялау.
// Тек тексереді, ештеңе өзгертпейді және консольге шығармайды.

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

function isRealDate(value) {
  if (typeof value !== "string" || !DATE_RE.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function isValidTime(value) {
  return typeof value === "string" && TIME_RE.test(value);
}

/**
 * Брондау сұрауының өрістерін тексереді.
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateBookingInput(candidate) {
  const errors = [];

  if (candidate === null || typeof candidate !== "object") {
    return { valid: false, errors: ["Брондау объектісі берілмеген"] };
  }

  if (!Number.isInteger(candidate.id) || candidate.id <= 0) {
    errors.push("id оң бүтін сан болуы керек");
  }
  if (!Number.isInteger(candidate.roomId)) {
    errors.push("roomId бүтін сан болуы керек");
  }
  if (typeof candidate.studentName !== "string" || candidate.studentName.trim() === "") {
    errors.push("Студенттің аты бос болмауы керек");
  }
  if (!isRealDate(candidate.date)) {
    errors.push("Күн YYYY-MM-DD форматында және нақты күн болуы керек");
  }
  if (!isValidTime(candidate.startTime)) {
    errors.push("Басталу уақыты HH:mm форматында болуы керек");
  }
  if (!isValidTime(candidate.endTime)) {
    errors.push("Аяқталу уақыты HH:mm форматында болуы керек");
  }

  return { valid: errors.length === 0, errors };
}
