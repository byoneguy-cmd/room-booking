# room-booking

Университет аудиторияларын брондауға арналған консольдік жүйе (JavaScript, Node.js, ES modules). Графикалық интерфейс жоқ, барлық сценарийлер `main.js` арқылы іске қосылады.

## Мүмкіндіктер

- аудиторияларды нөмірі/атауы бойынша іздеу (регистрге тәуелсіз) — `searchRooms`
- минималды сыйымдылық бойынша сүзу — `filterByCapacity`
- уақыт аралықтарының қабаттаспауын тексеру — `isRoomAvailable`
- валидациямен брондау жасау — `createBooking`
- қосымша: брондауды жою (`cancelBooking`), деректерді валидациялау (`validateBookingInput`), бос аудиторияларды таңдау (`findAvailableRooms`)

## Іске қосу

Қажет: Node.js 18 немесе жаңарақ.

```bash
git clone https://github.com/byoneguy-cmd/room-booking.git
cd room-booking
node main.js
```

`main.js` барлық сценарийлерді орындап, күтілетін және нақты нәтижені шығарады. Барлығы дұрыс болса, соңында `Қорытынды: 21 өтті, 0 қате` жазуы шығады.

## Құрылым

```
data/data.js              бастапқы деректер
utils/roomUtils.js        іздеу және сүзу
utils/validation.js       деректерді валидациялау
services/bookingService.js  қолжетімділік және брондау
main.js                   іске қосу және тесттер
architecture.md           архитектураның сипаттамасы
report.docx               практикалық жұмыс бойынша есеп
```

Толығырақ: [architecture.md](architecture.md).


git init
git add .
git commit -m "feat: implement room booking console system"
git branch -M main
git remote add origin https://github.com/byoneguy-cmd/room-booking.git
git push -u origin main