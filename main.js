// Іске қосу нүктесі: функцияларды шақырады, сценарийлерді тексереді, нәтижені консольге шығарады.
// Іске қосу: node main.js

import { rooms, bookings } from "./data/data.js";
import { searchRooms, filterByCapacity } from "./utils/roomUtils.js";
import { validateBookingInput } from "./utils/validation.js";
import {
  ERRORS,
  isRoomAvailable,
  createBooking,
  cancelBooking,
  findAvailableRooms
} from "./services/bookingService.js";

let passed = 0;
let failed = 0;

function check(label, expected, actual) {
  const ok = JSON.stringify(expected) === JSON.stringify(actual);
  if (ok) passed++;
  else failed++;
  console.log(`${ok ? "[ӨТТІ]" : "[ҚАТЕ]"} ${label}`);
  console.log(`   күтілетін: ${JSON.stringify(expected)}`);
  console.log(`   нақты:     ${JSON.stringify(actual)}`);
}

// Нәтиженің салыстыруға ыңғайлы қысқаша түрі
const summary = (result) => ({
  success: result.success,
  error: result.error,
  count: result.bookings.length
});

const names = (list) => list.map((room) => room.name);
const snapshot = JSON.stringify(bookings); // бастапқы деректер өзгермегенін соңында тексереміз

console.log("=== Аудиторияларды брондау жүйесі ===\n");

// ---------- 1-сценарий: іздеу және сүзу ----------
console.log("--- 1. Іздеу және сүзу ---");
check('searchRooms("301")', ["301"], names(searchRooms(rooms, "301")));
check("filterByCapacity(30)", ["301", "502"], names(filterByCapacity(rooms, 30)));
console.log();

// ---------- 2-6 сценарийлер: брондау (әрқайсысы бастапқы массивпен) ----------
console.log("--- 2. Брондау сценарийлері (бастапқы массив) ---");

const base = { id: 2, studentName: "Aigerim", date: "2026-12-10" };

const r2 = createBooking(rooms, bookings, { ...base, roomId: 1, startTime: "09:30", endTime: "10:30" });
check("№301, 09:30-10:30: қабаттасады", { success: false, error: ERRORS.TIME_OVERLAP, count: 1 }, summary(r2));

const r3 = createBooking(rooms, bookings, { ...base, roomId: 1, startTime: "11:30", endTime: "12:00" });
check("№301, 11:30-12:00: сәтті", { success: true, error: null, count: 2 }, summary(r3));

const r4 = createBooking(rooms, bookings, { ...base, roomId: 2, startTime: "10:00", endTime: "11:30" });
check("№405, 10:00-11:30: басқа аудитория, сәтті", { success: true, error: null, count: 2 }, summary(r4));

const r5 = createBooking(rooms, bookings, { ...base, roomId: 1, startTime: "11:00", endTime: "10:00" });
check("№301, 11:00-10:00: уақыт аралығы дұрыс емес", { success: false, error: ERRORS.INVALID_TIME_RANGE, count: 1 }, summary(r5));

const r6 = createBooking(rooms, bookings, { ...base, roomId: 999, startTime: "10:00", endTime: "11:00" });
check("roomId 999: аудитория табылмады", { success: false, error: ERRORS.ROOM_NOT_FOUND, count: 1 }, summary(r6));
console.log();

// ---------- Қосымша тексерулер ----------
console.log("--- 3. Қосымша тексерулер ---");

// Бас тартылғанда бастапқы массивтің өзі қайтарылады
check("бас тартылғанда бастапқы массив қайтады", true, r2.bookings === bookings);

// Аяқталу уақыты келесінің басталуымен сәйкес келеді (10:00-да аяқталады, 10:00-да басталады)
const touching = createBooking(rooms, bookings, { ...base, roomId: 1, startTime: "09:00", endTime: "10:00" });
check("№301, 09:00-10:00: шекаралас, сәтті", true, touching.success);

// Басқа күн
const otherDay = createBooking(rooms, bookings, { ...base, roomId: 1, date: "2026-12-11", startTime: "10:00", endTime: "11:30" });
check("№301, басқа күні, сол уақыт: сәтті", true, otherDay.success);

// id қайталануы
const dup = createBooking(rooms, bookings, { ...base, id: 1, roomId: 2, startTime: "14:00", endTime: "15:00" });
check("қайталанатын id", { success: false, error: ERRORS.DUPLICATE_ID, count: 1 }, summary(dup));

// Тізбектей брондау: жаңа массивпен жұмыс
const chained = createBooking(rooms, r3.bookings, { id: 3, roomId: 1, studentName: "Dana", date: "2026-12-10", startTime: "11:45", endTime: "12:15" });
check("жаңа массивпен: 11:45-12:15 қабаттасады", { success: false, error: ERRORS.TIME_OVERLAP, count: 2 }, summary(chained));

check("isRoomAvailable(№301, 10:30-11:00)", false, isRoomAvailable(bookings, { roomId: 1, date: "2026-12-10", startTime: "10:30", endTime: "11:00" }));
check("isRoomAvailable(№502, 10:30-11:00)", true, isRoomAvailable(bookings, { roomId: 3, date: "2026-12-10", startTime: "10:30", endTime: "11:00" }));
console.log();

// ---------- Қосымша тапсырмалар ----------
console.log("--- 4. Қосымша тапсырмалар ---");

const cancelled = cancelBooking(bookings, 1);
check("cancelBooking(id=1)", { success: true, error: null, count: 0 }, summary(cancelled));
check("cancelBooking(id=99)", { success: false, error: ERRORS.BOOKING_NOT_FOUND, count: 1 }, summary(cancelBooking(bookings, 99)));

const busy = findAvailableRooms(rooms, bookings, { minCapacity: 30, date: "2026-12-10", startTime: "10:00", endTime: "11:00" });
check("бос аудиториялар (>=30, 10:00-11:00)", ["502"], names(busy));
const free = findAvailableRooms(rooms, bookings, { minCapacity: 30, date: "2026-12-10", startTime: "12:00", endTime: "13:00" });
check("бос аудиториялар (>=30, 12:00-13:00)", ["301", "502"], names(free));

check("validateBookingInput: дұрыс деректер", { valid: true, errors: [] },
  validateBookingInput({ id: 5, roomId: 1, studentName: "Alex", date: "2026-12-10", startTime: "10:00", endTime: "11:00" }));
const bad = validateBookingInput({ id: -1, roomId: 1, studentName: " ", date: "2026-02-30", startTime: "25:00", endTime: "11:00" });
check("validateBookingInput: қате деректер (4 қате)", { valid: false, count: 4 }, { valid: bad.valid, count: bad.errors.length });
console.log();

// ---------- Бастапқы деректер өзгермегені ----------
check("бастапқы bookings массиві өзгермеді", true, snapshot === JSON.stringify(bookings));

console.log(`\nҚорытынды: ${passed} өтті, ${failed} қате`);
process.exitCode = failed === 0 ? 0 : 1;
