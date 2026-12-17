// All page content. Source: veon/client.json and the client's current site (texts, prices, team, photos).
// Nothing here is invented: no counters, reviews or awards.

export const contacts = {
  phoneHref: "tel:+380662042520",
  phoneText: "+38 066 204 25 20",
  whatsapp: "https://wa.me/380662042520",
  email: "office.mail.asb@gmail.com",
  address: "04053, Київ, вул. Гоголівська, 39, офіс 312",
  instagram: "https://www.instagram.com/architects.asb/",
  facebook: "https://www.facebook.com/asb.architects/",
};

export const nav = [
  { href: "#proekty", label: "Проєкти" },
  { href: "#poslugy", label: "Послуги і ціни" },
  { href: "#pidkhid", label: "Підхід" },
  { href: "#komanda", label: "Команда" },
  { href: "#kontakty", label: "Контакти" },
];

export interface Img { base: string; widths: number[]; w: number; h: number; alt: string; }

/** Projects in the first-screen registry and in «Вибрані роботи». Types and areas come from the client's project pages. */
export const registry: { key: string; name: string; type: string; target: string; img: Img }[] = [
  { key: "355", name: "355 HOUSE", type: "приватний будинок", target: "#obj-355",
    img: { base: "/img/hero-355", widths: [400, 640, 960], w: 960, h: 1200, alt: "355 HOUSE — фасад приватного будинку з терасою" } },
  { key: "mushroom", name: "Mushroom house", type: "будинок у горах", target: "#obj-mushroom",
    img: { base: "/img/hero-mushroom", widths: [400, 640, 960], w: 960, h: 1200, alt: "Mushroom house — будинок на гірському схилі серед ялин" } },
  { key: "qdro", name: "QDRO", type: "блокований будинок", target: "#obj-qdro",
    img: { base: "/img/hero-qdro", widths: [400, 640, 960], w: 960, h: 1200, alt: "QDRO — скляний фасад і тераса блокованого будинку ввечері" } },
  { key: "aframe", name: "299 HOUSE A-FRAME", type: "приватний будинок", target: "#obj-aframe",
    img: { base: "/img/hero-aframe", widths: [400, 640, 960], w: 960, h: 1200, alt: "299 HOUSE A-FRAME — трикутний будинок серед сосен у сутінках" } },
  { key: "228", name: "Вілла 228", type: "інтер’єр вілли", target: "#obj-228",
    img: { base: "/img/hero-228", widths: [400, 640, 960], w: 960, h: 1200, alt: "Вілла 228 — вітальня з кутовим диваном" } },
];

export const works: { id: string; name: string; meta: string; layout: string; sizes: string; img: Img }[] = [
  { id: "obj-355", name: "355 HOUSE", meta: "Приватний будинок", layout: "w8",
    sizes: "(min-width: 1024px) 62vw, 100vw",
    img: { base: "/img/work-355", widths: [640, 1024, 1600], w: 1600, h: 1067, alt: "355 HOUSE — двоповерховий будинок з горизонтальними консолями даху" } },
  { id: "obj-mushroom", name: "Mushroom house", meta: "Будинок у горах · 260 м² · без централізованих мереж, сонячні панелі", layout: "w4 tall",
    sizes: "(min-width: 1024px) 31vw, 100vw",
    img: { base: "/img/work-mushroom", widths: [480, 720, 1000], w: 1000, h: 1250, alt: "Mushroom house — будинок, вбудований у трав’янистий схил під лісом" } },
  { id: "obj-qdro", name: "QDRO", meta: "Блокований будинок на 4 квартири · 880 м²", layout: "w5 tall",
    sizes: "(min-width: 1024px) 39vw, 100vw",
    img: { base: "/img/work-qdro", widths: [480, 720, 1000], w: 1000, h: 1250, alt: "QDRO — фасади з металу й штукатурки, вигляд згори" } },
  { id: "obj-aframe", name: "299 HOUSE A-FRAME", meta: "Приватний будинок", layout: "w7",
    sizes: "(min-width: 1024px) 54vw, 100vw",
    img: { base: "/img/work-aframe", widths: [640, 1024, 1400], w: 1400, h: 933, alt: "299 HOUSE A-FRAME — будинок з крутим трикутним дахом серед сосен" } },
  { id: "obj-228", name: "Вілла 228", meta: "Інтер’єр вілли", layout: "w7",
    sizes: "(min-width: 1024px) 54vw, 100vw",
    img: { base: "/img/work-228", widths: [640, 1024, 1400], w: 1400, h: 933, alt: "Вілла 228 — світла вітальня з високими вікнами й люстрою" } },
  { id: "obj-304", name: "304 Shovkovichna apt.", meta: "Інтер’єр квартири", layout: "w5 tall",
    sizes: "(min-width: 1024px) 39vw, 100vw",
    img: { base: "/img/work-304", widths: [480, 720, 1000], w: 1000, h: 1250, alt: "304 Shovkovichna apt. — вітальня з паркетом ялинкою і балконними дверима" } },
];

/** Stage line: architecture (АР/АС) prices from /ua/services. */
export const stages = [
  { code: "ПП", name: "Передпроєкт", price: "від 1000 у.о.", note: "" },
  { code: "ЕП", name: "Ескізний проєкт", price: "від 2 у.о./м²", note: "двостадійне — від 20 у.о./м²" },
  { code: "П", name: "Проєкт", price: "від 2 у.о./м²", note: "тристадійне" },
  { code: "Р", name: "Робоча документація", price: "від 3 у.о./м²", note: "тристадійне, марка АС" },
  { code: "РП", name: "Робочий проєкт", price: "від 20 у.о./м²", note: "двостадійне; АС — від 30 у.о./м²" },
  { code: "Нагляд", name: "Авторський і технічний", price: "60 у.о./виїзд", note: "" },
];

export const services: { title: string; lead: string; rows: [string, string][] }[] = [
  { title: "Архітектура", lead: "Приватні заміські будинки й котеджі, громадські будівлі до класу наслідків СС3 включно.",
    rows: [
      ["«ПП» Передпроєкт, марка АР", "від 1000 у.о."],
      ["Містобудівний розрахунок", "від 1000 у.о."],
      ["«ЕП» Ескізний проєкт, АР — тристадійне", "від 2 у.о./м²"],
      ["«ЕП» Ескізний проєкт, АР — двостадійне", "від 20 у.о./м²"],
      ["«П» Проєкт, АР — тристадійне", "від 2 у.о./м²"],
      ["«Р» Робоча документація, АС — тристадійне", "від 3 у.о./м²"],
      ["«РП» Робочий проєкт, АР — двостадійне", "від 20 у.о./м²"],
      ["«РП» Робочий проєкт, АС — двостадійне", "від 30 у.о./м²"],
    ] },
  { title: "Дизайн інтер’єру", lead: "Інтер’єри приватних і громадських об’єктів.",
    rows: [
      ["«ЕП» Ескізний проєкт, АІ", "від 20 у.о./м²"],
      ["«РП» Робочий проєкт, АІ", "від 30 у.о./м²"],
      ["Ескізи шаф", "від 20 у.о./м² фасаду"],
      ["Ескізи індивідуальних меблів", "індивідуальний розрахунок"],
      ["Підбір матеріалів і меблювання", "10 у.о./м²"],
    ] },
  { title: "Конструкції", lead: "Розрахунок і проєктування залізобетонних, металевих і дерев’яних конструкцій.",
    rows: [
      ["«П» Проєкт, марка КР — тристадійне", "від 1 у.о./м²"],
      ["«Р» Робоча документація, КС — тристадійне", "від 2 у.о./м²"],
      ["«РП» Робочий проєкт, КС — двостадійне", "від 5 у.о./м²"],
      ["Авторський нагляд за конструкціями", "50 у.о./виїзд"],
    ] },
  { title: "Інженерні мережі", lead: "Опалення, вентиляція, водопостачання, водовідведення та інші розділи.",
    rows: [
      ["ОВ і ВК, залежно від стадії", "від 0,5 до 1,5 у.о./м²"],
      ["Електрика, слабкострумні мережі, освітлення, аудіо-відео", "за технічним завданням"],
    ] },
  { title: "Нагляд і супровід", lead: "Бюро веде об’єкт і на будівництві.",
    rows: [
      ["Авторський нагляд", "60 у.о./виїзд"],
      ["Технічний нагляд", "60 у.о./виїзд"],
      ["Організація будівництва, представництво інтересів клієнта", "1000 у.о./місяць"],
    ] },
];

/** «Чому ми?» from the client's homepage. */
export const principles = [
  { title: "Функціональний і креативний ескізний проєкт", text: "Ми регулярно відстежуємо тенденції в архітектурі, вивчаємо нові прийоми. Ми дбаємо про функцію вашого об’єкта — робимо його максимально зручним для вас." },
  { title: "Самодостатність", text: "Автономія від централізованих мереж, відновлювані джерела енергії — новий тренд в інженерному оснащенні об’єкта. Ми допоможемо вам оптимізувати ваші експлуатаційні витрати." },
  { title: "Надійні конструктивні рішення", text: "Ми розробляємо проєктну документацію, яка не викликає питань у будівельників." },
  { title: "Турбота про здоров’я", text: "У проєктуванні ми враховуємо вентиляцію приміщень, інсоляцію (природне освітлення), хімічний склад матеріалів і їхній радіаційний фон." },
];

export const leads = [
  { name: "Бреус Олексій", role: "Керівник студії, головний архітектор" },
  { name: "Бреус Тетяна", role: "Головний архітектор" },
];
export const team = [
  { name: "Мороз Ілля", role: "Старший архітектор" },
  { name: "Шумейко Володимир", role: "Інженер ОВК" },
  { name: "Сичугов Володимир", role: "Архітектор" },
  { name: "Денисенко Діна", role: "Архітектор" },
  { name: "Кучинський Олексій", role: "Конструктор" },
];

/** Publications listed on the client's homepage, without Russian outlets. */
export const publications = ["DJOURNAL", "NEWBud", "Landiz", "WORLDBUILD", "Designwelove", "NM House", "TSN", "The Village", "PRIMA INTERIOR"];
