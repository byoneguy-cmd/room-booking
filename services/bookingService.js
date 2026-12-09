// Брондау логикасы: қолжетімділікті тексеру және жазба жасау.
// Бизнес-логика ішінде console.log жоқ, деректер тек параметр арқылы келеді.

import { filterByCapacity } from "../utils/roomUtils.js";

// Қателер мәтіндері бір жерде сақталады (main.js күтілетін нәтижені салыстыру үшін қолданады)
export const ERRORS = {
  ROOM_NOT_FOUND: "Аудитория табылмады",
  INVALID_TIME_RANGE: "Уақыт аралығы дұрыс емес",
  TIME_OVERLAP: "Уақыт аралықтары қабаттасады",
  DUPLICATE_ID: "Брондау id мәні қайталанады",
  BOOKING_NOT_FOUND: "Брондау табылмады"
};

// "HH:mm" -> түннен бергі минуттар (салыстыру үшін ыңғайлы)
function toMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

/**
 * Берілген аудитория мен күн үшін candidate уақыт аралығы
 * бар брондаулармен қабаттаспаса true қайтарады.
 *
 * Екі аралық [a1, a2) және [b1, b2) қабаттасады, егер a1 < b2 және b1 < a2.
 * Қатаң теңсіздік аяқталу уақыты = келесінің басталу уақыты жағдайына рұқсат береді.
 */
export function isRoomAvailable(bookings, candidate) {
  const start = toMinutes(candidate.startTime);
  const end = toMinutes(candidate.endTime);

  const hasOverlap = bookings.some(
    (booking) =>
      booking.roomId === candidate.roomId &&
      booking.date === candidate.date &&
      start < toMinutes(booking.endTime) &&
      toMinutes(booking.startTime) < end
  );

  return !hasOverlap;
}

/**
 * Брондау жасауға әрекет етеді. Бастапқы массивті ӨЗГЕРТПЕЙДІ.
 * @returns {{ success: boolean, bookings: object[], error: string | null }}
 */
export function createBooking(rooms, bookings, candidate) {
  const fail = (error) => ({ success: false, bookings, error });

  // 1. Аудитория жүйеде бар ма?
  if (!rooms.some((room) => room.id === candidate.roomId)) {
    return fail(ERRORS.ROOM_NOT_FOUND);
  }

  // 2. Басталу уақыты аяқталудан қатаң ерте ме?
  if (toMinutes(candidate.startTime) >= toMinutes(candidate.endTime)) {
    return fail(ERRORS.INVALID_TIME_RANGE);
  }

  // 3. id қайталанбай ма?
  if (bookings.some((booking) => booking.id === candidate.id)) {
    return fail(ERRORS.DUPLICATE_ID);
  }

  // 4. Уақыт қабаттаспай ма? (алгоритмді қайталамай, isRoomAvailable қолданылады)
  if (!isRoomAvailable(bookings, candidate)) {
    return fail(ERRORS.TIME_OVERLAP);
  }

  // Сәтті: жаңа массив қайтарылады, бастапқысы өзгермейді
  return { success: true, bookings: [...bookings, { ...candidate }], error: null };
}

/**
 * Қосымша тапсырма: id бойынша брондауды жою (жаңа массив қайтарады).
 */
export function cancelBooking(bookings, id) {
  if (!bookings.some((booking) => booking.id === id)) {
    return { success: false, bookings, error: ERRORS.BOOKING_NOT_FOUND };
  }
  return {
    success: true,
    bookings: bookings.filter((booking) => booking.id !== id),
    error: null
  };
}

/**
 * Қосымша тапсырма: сыйымдылығы, күні және уақыты бойынша бос аудиторияларды таңдау.
 * Бұрын жазылған filterByCapacity және isRoomAvailable қайта қолданылады.
 */
export function findAvailableRooms(rooms, bookings, { minCapacity, date, startTime, endTime }) {
  return filterByCapacity(rooms, minCapacity).filter((room) =>
    isRoomAvailable(bookings, { roomId: room.id, date, startTime, endTime })
  );
}
