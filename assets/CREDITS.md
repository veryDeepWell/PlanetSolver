# Источники иллюстраций

Petit Planet и игровые изображения © HoYoverse. Этот проект не является официальным.

- Персонажи (`tika`, `yunguo`, `manna`, `isaki`, `msafiri`, `harpeno`, `dorjelang`, `heyu`, `rebella`, `medowlyn`, `glenn`, `mors`): игровые иллюстрации через `https://img.petitplanetwiki.net/petitplanet/entries/neighbor/{name}.webp`.
- Предметы, культуры, рецепты, мебель и одежда: игровые изображения со страниц [Gameta](https://gameta.gg/petit-planet/). Исходные адреса записаны в HTML соответствующей страницы и воспроизводятся скриптом `tools/fetch-items.py`. Файлы названы по игровому имени. `items.json` сопоставляет первые загруженные предметы и локальные пути.
- `ginkgo.webp`, `bamboo.webp`: `https://img.petitplanetwiki.net/petitplanet/entries/misc/ginkgo.webp` и `bamboo-tree.webp`.
- `starsea-map.jpg`: [игровая карта Hexia H83](https://petitplanetwiki.net/images/starsea-map/basemaps/hexia-h83.jpg), через Petit Planet Guide.
- `voyage-scene.webp`, `companions.webp`: игровые скриншоты через [Starsea Voyage](https://petitplanetwiki.net/starsea-voyage/).
- Шесть изображений Luca Fruits: `https://petitplanetwiki.net/images/fruit/{name}.webp`, через [Luca Arbor](https://petitplanetwiki.net/luca-arbor/).
- Небольшие игровые значки (`tree`, `shop`, `voyage` и другие): ресурсы интерфейса Petit Planet через Gameta; адреса в `tools/fetch-assets.py`.
- `favicon.svg` и линейные иконки в `app.js` созданы для Planet Solver.

Изображения хранятся локально: сайт не зависит от доступности сторонних CDN. Шрифт Golos Text загружается с Google Fonts; при отсутствии сети используется системный.

## Расширенный каталог от 9 декабря 2026

- `catalog/*.webp`: игровые изображения через публичные каталоги [Gameta](https://gameta.gg/petit-planet/) и [My Petit Planet](https://mypetitplanet.com/items/). Хеш имени файла вычисляется из исходного URL. Адреса воспроизводятся скриптами `tools/import-catalog.py` и `tools/import-extras.py`; уже загруженные файлы повторно не скачиваются.
- `item-placeholder.svg`: нейтральная заглушка, созданная для Planet Solver; применяется, если игровой иконки в источнике нет.
- Фактические записи в `catalog-data.js` и `catalog-extra.js` основаны на открытых каталогах этих сайтов: имена, параметры, рецепты и источники получения. Русские названия основного снимка взяты из русской версии каталога Gameta; дополнительные названия переведены для справочника. Это не заявление об официальной локализации.
- Художественные описания, статьи и чужой код интерфейса в импорт не включены. В каждой карточке есть ссылка на соответствующую страницу источника. Наличие записи в базе не подтверждает её доступность в текущей версии игры.

## Данные готовки от 12 декабря 2026

Имена продуктов, числовые параметры и составы рецептов: [Gameta](https://gameta.gg/petit-planet/recipes/) и [My Petit Planet](https://mypetitplanet.com/items/). Точные списки допустимых ингредиентов, включая качество и цвет особых форм: [Petit Planet Dex, конфигурация 1.0.0](https://petitplanetdex.com/guides/recipes). Скрипт `tools/import-cooking.py` сохраняет только фактические поля и ссылки на источники. Статьи, художественные описания, интерфейсы, CSS, JS и графические атласы этого сайта не копируются. Для вешенки, у которой нет локальной игровой иконки, используется собственная `item-placeholder.svg`.
