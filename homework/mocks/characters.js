import { mergeCharacterProfiles } from "../modules/mergeCharacterProfiles.js";

// Модель данных (Model в паттерне MVC)
// aliases - массив строк
// Коллекция mock-объектов персонажей для эмуляции ответа от сервера/базы данных
const characterCards = [
    {
        id: 1,
        name: "Hello Kitty",
        aliases: ["hello", "hellokitty", "kitty"],
        category: "кошечка",
        src: "images/hello kitty.webp",
        shortDesc: "Добрая и искренняя девочка с фирменным красным бантиком, обожающая печь яблочные пироги!",
        birthday: "1 ноября"
    },
    {
        id: 2,
        name: "Kuromi",
        aliases: ["kuro", "kuromi", "romi"],
        category: "зайка",
        src: "images/kuromi.webp",
        shortDesc: "Озорная бунтарка в чёрной шутовской шапочке с розовым черепом, обожающая романтику",
        birthday: "31 октября"
    },
    {
        id: 3,
        name: "Cinnamoroll",
        aliases: ["cinna", "cinnamoroll", "roll"],
        category: "собачка",
        src: "images/cinamonroll.webp",
        shortDesc: "Белый пушистый щенок с длинными ушками, который умеет парить в воздухе, как облачко",
        birthday: "6 марта"
    },
    {
        id: 4,
        name: "My Melody",
        aliases: ["my", "mymelody", "melody"],
        category: "зайка",
        src: "images/my melody.webp",
        shortDesc: "Невероятно милая и искренняя белая крольчиха в розовом капюшоне, лучшая подружка Hello Kitty",
        birthday: "18 января"
    }
];
// увлечения и послание (запись ищется по id)
const characterDetailsById = {
    1: {
        hobby: "Выпечка сладостей, чтение добрых книжек, коллекционирование милых вещей и путешествия",
        quote: "Hello Kitty напоминает, что друзей никогда не бывает слишком много!"
    },
    2: {
        hobby: "Флирт, полеты в Баку, записи в блокнотик, провокации My Melody, шалости (иногда)",
        quote: "Заметка Куроми: Будь смелой, будь собой и никогда не сдавайся!"
    },
    3: {
        hobby: "Веселье с друзьями, спорт, отдых, переодевания, еда, творить и создавать, безделье",
        quote: "Пожелание Cinnamoroll: пусть сегодняшний день будет мягким и сладким, как булочка с корицей!"
    },
    4: {
        hobby: "Выпечка печенья вместе с мамой, поедание миндального пирога и милые вещи",
        quote: "Послание от My Melody: Доброта и забота о близких могут растопить любое сердечко!"
    }
};
// общие значения для категории если полей еще нет
const defaultCharacterProfile = {
    category: "персонаж",
    hobby: "Увлечения пока не указаны",
    quote: "Послание пока не добавлено"
};

export const characters = characterCards.map((characterCard) => {
    const characterDetails = characterDetailsById[characterCard.id] ?? {};

    return mergeCharacterProfiles(
        characterCard,
        characterDetails,
        defaultCharacterProfile
    );
});
