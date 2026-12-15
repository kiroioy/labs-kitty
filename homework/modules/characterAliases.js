// считает короткие имена, которые совпадают с началом полного имени
export function countCharacterAliasPrefixes(characterAliases, characterName) {
    const aliasCounts = new Map();

    // число повторений каждого короткого имени для учета всех совпадений
    for (const alias of characterAliases) {
        const previousCount = aliasCounts.get(alias) ?? 0;
        aliasCounts.set(alias, previousCount + 1);
    }

    let matchingAliasCount = 0;
    let characterPrefix = characterName;

    // проверяем полное имя и укорачиваем его с конца, пока строка не станет пустой
    while (characterPrefix !== "") {
        // прибавляем число вхождений префикса (или ноль если его нет в списке)
        matchingAliasCount += aliasCounts.get(characterPrefix) ?? 0;
        characterPrefix = characterPrefix.slice(0, -1);
    }

    return matchingAliasCount;
}
