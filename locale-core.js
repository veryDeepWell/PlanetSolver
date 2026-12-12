/* Pure text localisation, shared by the browser and checks. */
function makeEnglishTranslator(terms,ui){const cyrillic=/[А-Яа-яЁё]/;
const dictionary={...terms,...ui};
 const escapeRegex=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const keys=Object.keys(dictionary).filter(k=>cyrillic.test(k)).sort((a,b)=>b.length-a.length);
 const pattern=new RegExp('(?<![А-Яа-яЁё])(?:'+keys.map(escapeRegex).join('|')+')(?![А-Яа-яЁё])','g');
 function englishText(value){let text=String(value??'');if(!cyrillic.test(text))return text;if(dictionary[text])return dictionary[text];text=text.replace(/Каталоги, (\d+) гайдов и статей и (\d+) полезные фишки для вашей планеты\./g,'Catalogues, $1 guides and articles and $2 quick tips for your planet.').replace(/В русскоязычном справочнике: (\d+) записей, (\d+) островов Hexia H83 и (\d+) гайдов и статей, (\d+) полезные фишки\./g,'This guide contains $1 entries, $2 Hexia H83 islets, $3 articles and $4 quick tips.').replace(/(\d+) материалов о жизни на планете\. Проверено по интернет-источникам 09\.12\.2026\./g,'$1 articles about planet life. Internet references checked December 9, 2026.').replace(/(\d+) коротких подсказки с переходами к подробным статьям\./g,'$1 quick tips linked to detailed guides.').replace(/Все (\d+) материалов/g,'All $1 articles').replace(pattern,key=>dictionary[key]);return text
 .replace(/Найдено: (\d+)/g,'Found: $1').replace(/Подсказок: (\d+)/g,'Tips: $1').replace(/Островов: (\d+)/g,'Islets: $1').replace(/Подходят по составу: (\d+)/g,'Matching recipes: $1').replace(/Рецептов: (\d+) · изучено (\d+)/g,'Recipes: $1 · learned: $2')
 .replace(/(\d+) (?:записей|записи|запись)/g,'$1 entries').replace(/показано (\d+)/g,'showing $1').replace(/показаны/g,'showing').replace(/По (\d+) на странице/g,'$1 per page').replace(/Страница (\d+)/g,'Page $1')
 .replace(/Все подходящие продукты \((\d+)\)/g,'All accepted ingredients ($1)').replace(/(\d+) подходят/g,'$1 accepted').replace(/Остальные (\d+) рецептов/g,'$1 more recipes').replace(/Подходит в (\d+) рецептов/g,'Used in $1 recipes')
 .replace(/Используется в изготовлении · (\d+)/g,'Used in crafting · $1').replace(/Всего продуктов: (\d+)/g,'Total ingredients: $1').replace(/Запаса хватает на (\d+) порц\./g,'Enough for $1 servings.')
 .replace(/Показать ещё (\d+)/g,'Show $1 more').replace(/До Chef (\d+)/g,'Up to Chef $1').replace(/Уровень (\d+)/g,'Level $1').replace(/Добавлено в кухню:/g,'Added to kitchen:').replace(/Количество:/g,'Quantity:').replace(/Открыть:/g,'Open:').replace(/Добавить:/g,'Add:').replace(/Убрать:/g,'Remove:')
 .replace(/Опыт за готовку:/g,'Proficiency from cooking:').replace(/за еду:/g,'from eating:').replace(/дневной предел из карточки:/g,'daily limit from the reference:').replace(/Звёзды блюда и качество ингредиента учитываются отдельно\./g,'Dish stars and ingredient quality are separate.')
 .replace(/(\d+) секунд/g,'$1 seconds').replace(/(\d+) мин чтения/g,'$1 min read').replace(/(\d+) (?:гайдов и статей|материалов)/g,'$1 guides and articles').replace(/(\d+) полезные фишки/g,'$1 quick tips').replace(/(\d+) источника?/g,'$1 sources');}

return englishText;
}
