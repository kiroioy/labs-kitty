// сравнивает содержимое объектов, в том числе вложенные объекты и массивы
export function isEqualObj(first, second) {
    // одинаковые значения и ссылки на один объект сразу считаются равными
    if (Object.is(first, second)) {
        return true;
    }

    // после быстрой проверки раскрывать поля можно только у двух объектов
    if (first === null || second === null || typeof first !== "object" || typeof second !== "object") {
        return false;
    }

    // прототип помогает отличить обычный объект от массива и экземпляров других типов
    const prototype = Object.getPrototypeOf(first);
    if (prototype !== Object.getPrototypeOf(second)) {
        return false;
    }

    // по полям сравниваем обычные объекты, массивы и объекты без прототипа
    if (prototype !== Object.prototype && prototype !== Array.prototype && prototype !== null) {
        return false;
    }

    // проверяем набор собственных ключей и рекурсивно сравниваем значения по каждому ключу
    const fields = Reflect.ownKeys(first);
    return fields.length === Reflect.ownKeys(second).length && fields.every((field) => (
        Object.hasOwn(second, field) && isEqualObj(first[field], second[field])
    ));
}
