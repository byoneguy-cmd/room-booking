// Аудиторияларды іздеу және сүзу. Таза функциялар: деректер параметр арқылы беріледі.

/**
 * Аудиторияларды нөмірі/атауы бойынша іздейді (регистр ескерілмейді).
 * Атауында іздеу жолы кездесетін аудиториялар қайтарылады.
 * Бос немесе жол емес сұраныс үшін бос массив қайтарылады.
 */
export function searchRooms(rooms, query) {
  if (typeof query !== "string") return [];
  const normalized = query.trim().toLowerCase();
  if (normalized === "") return [];

  return rooms.filter((room) =>
    String(room.name).toLowerCase().includes(normalized)
  );
}

/**
 * Сыйымдылығы minCapacity-ден кем емес аудиторияларды қайтарады.
 */
export function filterByCapacity(rooms, minCapacity) {
  return rooms.filter((room) => room.capacity >= minCapacity);
}
