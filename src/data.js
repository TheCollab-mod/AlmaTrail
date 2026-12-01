export const ROUTES = [
  {
    id: 'kok-tobe', cat: 'city', level: 'easy', km: 2, hours: 1.5, up: 150, days: 0, season: [1, 1, 1, 1],
    ru: { name: 'Кок-Тобе', short: 'Прогулка на смотровую площадку над городом.', how: 'Подъём пешком от центра или на канатной дороге.', tips: ['Лучший вид на закате.', 'Обувь с нескользкой подошвой — на тропе бывает гравий.'] },
    kk: { name: 'Көктөбе', short: 'Қала үстіндегі шолу алаңына серуен.', how: 'Орталықтан жаяу немесе аспалы жолмен көтерілуге болады.', tips: ['Ең жақсы көрініс күн батқанда.', 'Тайғанамайтын табанды аяқкиім киіңіз: жолда қиыршық тас бар.'] },
    en: { name: 'Kok-Tobe', short: 'A short walk to the viewpoint above the city.', how: 'Walk up from the centre or take the cable car.', tips: ['Best views are at sunset.', 'Wear non-slip soles: the path has loose gravel.'] },
  },
  {
    id: 'medeu-shymbulak', cat: 'trail', level: 'medium', km: 5, hours: 3, up: 570, days: 0, season: [1, 1, 1, 1],
    ru: { name: 'Медеу — Шымбулак', short: 'Тропа от высокогорного катка к горнолыжному курорту.', how: 'Автобус или такси до Медеу, дальше пешком по тропе.', tips: ['Перепад высоты около 570 м — темп держите ровный.', 'Наверху заметно прохладнее, чем в городе.'] },
    kk: { name: 'Медеу — Шымбұлақ', short: 'Биік таудағы мұз айдынынан шаңғы курортына апаратын соқпақ.', how: 'Медеуге автобуспен немесе таксимен, әрі қарай жаяу.', tips: ['Биіктік айырмасы шамамен 570 м: қадамды бірқалыпты ұстаңыз.', 'Жоғарыда қаладан гөрі салқынырақ.'] },
    en: { name: 'Medeu – Shymbulak', short: 'A trail from the high-altitude rink to the ski resort.', how: 'Bus or taxi to Medeu, then walk the trail.', tips: ['The climb is about 570 m: keep a steady pace.', 'It is noticeably cooler at the top than in the city.'] },
  },
  {
    id: 'kok-zhailau', cat: 'plateau', level: 'easy', km: 7, hours: 4, up: 350, days: 0, season: [1, 1, 1, 0],
    ru: { name: 'Плато Кок-Жайляу', short: 'Спокойный маршрут по горному плато с видами на хребты.', how: 'На машине или такси до начала тропы, дальше пешком.', tips: ['Возьмите ветровку: на плато часто ветрено.', 'После дождя тропа скользкая.'] },
    kk: { name: 'Көкжайлау үстірті', short: 'Жота көріністері ашылатын тау үстіртімен жеңіл жорық.', how: 'Соқпақ басына көлікпен немесе таксимен, әрі қарай жаяу.', tips: ['Желден қорғайтын күртеше алыңыз: үстіртте жел жиі соғады.', 'Жаңбырдан кейін жол тайғақ болады.'] },
    en: { name: 'Kok-Zhailau Plateau', short: 'A relaxed route across a mountain plateau with ridge views.', how: 'Drive or take a taxi to the trailhead, then walk.', tips: ['Bring a windbreaker: the plateau is often windy.', 'The trail is slippery after rain.'] },
  },
  {
    id: 'big-almaty-lake', cat: 'lake', level: 'medium', km: 10, hours: 5, up: 600, days: 0, season: [0, 1, 1, 0],
    ru: { name: 'Большое Алматинское озеро', short: 'Бирюзовое озеро на высоте около 2500 м.', how: 'До начала тропы — на машине; дорога на озеро бывает ограничена.', tips: ['Выходите рано: к полудню на тропе больше людей.', 'Берите тёплую одежду — у воды холоднее даже летом.'] },
    kk: { name: 'Үлкен Алматы көлі', short: 'Шамамен 2500 м биіктіктегі көгілдір көл.', how: 'Соқпақ басына көлікпен; көлге апаратын жолға шектеу болуы мүмкін.', tips: ['Ерте шығыңыз: түске қарай адам көбейеді.', 'Жылы киім алыңыз: жазда да су жағасы салқын.'] },
    en: { name: 'Big Almaty Lake', short: 'A turquoise lake at roughly 2,500 m.', how: 'Drive to the trailhead; access to the lake road may be restricted.', tips: ['Start early: the trail gets busy by noon.', 'Pack warm clothes: it is cold by the water even in summer.'] },
  },
  {
    id: 'turgen-falls', cat: 'waterfall', level: 'medium', km: 9, hours: 5, up: 400, days: 0, season: [1, 1, 1, 0],
    ru: { name: 'Тургеньские водопады', short: 'Ущелье с каскадом водопадов, лучше всего весной и в начале лета.', how: 'На машине до ущелья, затем пешком вдоль реки.', tips: ['В половодье переправы могут быть опасны.', 'Проверьте погоду: в ущелье быстро портится.'] },
    kk: { name: 'Түрген сарқырамалары', short: 'Көктемде және жаз басында ең әдемі сарқырама шатқалы.', how: 'Шатқалға дейін көлікпен, әрі қарай өзен бойымен жаяу.', tips: ['Тасқын кезінде өткелдер қауіпті болуы мүмкін.', 'Ауа райын тексеріңіз: шатқалда ол тез өзгереді.'] },
    en: { name: 'Turgen Waterfalls', short: 'A gorge with a cascade of waterfalls, best in spring and early summer.', how: 'Drive to the gorge, then walk along the river.', tips: ['River crossings can be dangerous during high water.', 'Check the forecast: weather turns fast in the gorge.'] },
  },
  {
    id: 'butakovka', cat: 'waterfall', level: 'easy', km: 6, hours: 3, up: 250, days: 0, season: [1, 1, 1, 0],
    ru: { name: 'Бутаковское ущелье', short: 'Лёгкий выход к водопадам недалеко от города.', how: 'На машине или такси до начала ущелья.', tips: ['Хороший вариант для первого похода.', 'У воды камни скользкие — не прыгайте по ним.'] },
    kk: { name: 'Бутаков шатқалы', short: 'Қала маңындағы сарқырамаларға жеңіл жорық.', how: 'Шатқалдың басына көлікпен немесе таксимен.', tips: ['Алғашқы жорыққа жақсы нұсқа.', 'Су жанындағы тастар тайғақ: үстімен секірмеңіз.'] },
    en: { name: 'Butakovka Gorge', short: 'An easy trip to waterfalls close to the city.', how: 'Drive or take a taxi to the start of the gorge.', tips: ['A good option for a first hike.', 'Rocks by the water are slippery: do not jump across them.'] },
  },
  {
    id: 'charyn', cat: 'canyon', level: 'easy', km: 3, hours: 3, up: 100, days: 0, season: [1, 1, 1, 1], far: true,
    ru: { name: 'Чарынский каньон', short: 'Долина Замков — красные скалы причудливой формы.', how: 'Около 200 км от Алматы: поездка на целый день.', tips: ['Летом в каньоне очень жарко — нужна вода и головной убор.', 'Лучше ехать утром, чтобы вернуться засветло.'] },
    kk: { name: 'Шарын шатқалы', short: 'Қамалдар аңғары — тұрпаты ерекше қызыл жартастар.', how: 'Алматыдан шамамен 200 км: бір күндік сапар.', tips: ['Жазда шатқалда өте ыстық: су мен бас киім қажет.', 'Күндіз шығып, жарықта оралған дұрыс.'] },
    en: { name: 'Charyn Canyon', short: 'The Valley of Castles: red rocks in odd shapes.', how: 'About 200 km from Almaty, so plan a full day.', tips: ['It gets very hot in summer: take water and a hat.', 'Leave in the morning so you return before dark.'] },
  },
  {
    id: 'kolsai', cat: 'lake', level: 'hard', km: 25, hours: 0, up: 800, days: 3, season: [0, 1, 1, 0], far: true,
    ru: { name: 'Кольсайские озёра', short: 'Цепь горных озёр, поход на 2–3 дня.', how: 'Дорога около 300 км, затем пешие участки и ночёвка.', tips: ['Нужна ночёвка: заранее забронируйте место.', 'Для многодневного выхода обязательно сообщите маршрут близким.'] },
    kk: { name: 'Қолсай көлдері', short: 'Тау көлдерінің тізбегі, 2–3 күндік жорық.', how: 'Жол шамамен 300 км, әрі қарай жаяу бөліктер мен түнеу.', tips: ['Түнеу қажет: орынды алдын ала брондаңыз.', 'Көп күндік жорықта бағытты жақындарыңызға міндетті түрде айтыңыз.'] },
    en: { name: 'Kolsai Lakes', short: 'A chain of mountain lakes, a 2–3 day trip.', how: 'About 300 km by road, then walking sections and an overnight stay.', tips: ['You need an overnight stay: book ahead.', 'Always tell someone your route on a multi-day trip.'] },
  },
];

export const CATS = ['city', 'trail', 'plateau', 'lake', 'waterfall', 'canyon'];
export const LEVELS = ['easy', 'medium', 'hard'];
