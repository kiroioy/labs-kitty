// объединяет любое число объектов в одну карточку, сохраняя первое значение каждого поля
export function mergeCharacterProfiles(...characterProfiles) {
    const mergedFields = new Map();

    // обходим объекты в порядке передачи и берем пары из ключа и значения
    for (const profile of characterProfiles) {
        for (const [field, value] of Object.entries(profile)) {
            // записываем поле при первом появлении, даже если его значение равно нулю или пустой строке
            if (!mergedFields.has(field)) {
                mergedFields.set(field, value);
            }
        }
    }

    // собираем обычный объект из полей, накопленных в Map
    return Object.fromEntries(mergedFields);
}
