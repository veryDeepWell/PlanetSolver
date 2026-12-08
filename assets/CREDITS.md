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
