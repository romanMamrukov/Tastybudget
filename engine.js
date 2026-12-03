export const markets={LV:{lang:'lv',stores:['Rimi','Maxima','Lidl','Mego','Elvi','top!','Citro','Aibe','LaTS','Barbora','Sky']},LT:{lang:'lt',stores:['Maxima','Rimi','Lidl','Iki','Norfa','Aibė','Barbora']},EE:{lang:'et',stores:['Rimi','Maxima','Lidl','Coop','Selver','Prisma','Grossi','Barbora']}};
export const products={rice:{pack:1000,base:2},potato:{pack:1000,base:1},lentils:{pack:500,base:2},carrot:{pack:1000,base:1},oats:{pack:500,base:1.5},milk:{pack:1000,base:1.2}};
export const recipes=[{id:'rice',items:{rice:100,lentils:70,carrot:100}},{id:'soup',items:{potato:250,lentils:70,carrot:100}},{id:'porridge',items:{oats:80,milk:200}}];
export function demoOffers(country){return Object.entries(products).flatMap(([id,p],i)=>markets[country].stores.map((store,j)=>({id,store,cents:Math.round(p.base*100*(.85+((i*7+j*3)%9)/20)),pack:p.pack,source:'DEMO'})))}
export function plan(people,days,pantry={}){const menu=Array.from({length:days},(_,i)=>[recipes[2],recipes[i%2],recipes[(i+1)%2]]);const need={};for(const day of menu)for(const r of day)for(const [id,g] of Object.entries(r.items))need[id]=(need[id]||0)+g*people;for(const id in need)need[id]=Math.max(0,need[id]-(pantry[id]||0));return {menu,need}}
export function optimize(need,offers,stores,maxStores=2,travel=0){let best=null;const evaluate=ss=>{const rows=[];for(const [id,g] of Object.entries(need)){if(!g)continue;const options=offers.filter(o=>o.id===id&&ss.includes(o.store)).map(o=>({...o,count:Math.ceil(g/o.pack),total:Math.ceil(g/o.pack)*o.cents})).sort((a,b)=>a.total-b.total);if(!options.length)return;rows.push(options[0])}const used=new Set(rows.map(r=>r.store));const total=rows.reduce((s,r)=>s+r.total,0)+Math.max(0,used.size-1)*travel;if(!best||total<best.total)best={rows,total}};for(let i=0;i<stores.length;i++){evaluate([stores[i]]);if(maxStores>=2)for(let j=i+1;j<stores.length;j++)evaluate([stores[i],stores[j]])}return best}
export const extra={apple:{pack:1000,base:1.6},banana:{pack:1000,base:1.7},egg:{pack:600,base:3},chicken:{pack:500,base:4},pasta:{pack:500,base:1.3},tomato:{pack:400,base:1.2},beans:{pack:400,base:1.1},buckwheat:{pack:500,base:1.8},cabbage:{pack:1000,base:1},oil:{pack:500,base:2},yogurt:{pack:500,base:1.6},fish:{pack:400,base:4},bread:{pack:500,base:1.4},peas:{pack:400,base:1.2},onion:{pack:1000,base:1}};
Object.assign(products,extra);
export const allergens={milk:['milk'],yogurt:['milk'],egg:['eggs'],pasta:['gluten'],bread:['gluten'],oats:['gluten'],fish:['fish']};
export const catalog=[];
const add=(id,slot,items)=>catalog.push({id,slot,items,allergens:[...new Set(Object.keys(items).flatMap(k=>allergens[k]||[]))],tags:Object.keys(items).some(k=>['chicken','fish'].includes(k))?[]:Object.keys(items).some(k=>['milk','yogurt','egg'].includes(k))?['vegetarian']:['vegetarian','vegan']});
const preparation=["Сварить овсянку в молоке, добавить нарезанное яблоко.","Сварить овсянку в молоке, добавить нарезанный банан.","Промыть рис, варить в молоке на слабом огне до мягкости.","Отварить гречку, добавить молоко и прогреть.","Смешать йогурт с овсянкой и нарезанным яблоком.","Нарезать банан и смешать с йогуртом.","Обжарить томаты, добавить яйца и готовить до схватывания.","Взбить яйца с молоком, готовить на смазанной сковороде до схватывания.","Обмакнуть хлеб в смесь яйца и молока, обжарить с двух сторон.","Обжарить тонко нарезанный картофель и лук, залить яйцами и довести до готовности.","Сварить овсянку на воде, добавить яблоко.","Сварить овсянку на воде, добавить банан.","Отварить рис до мягкости, добавить нарезанное яблоко.","Отварить гречку, добавить яблоко.","Поджарить хлеб и отдельно приготовить яйцо до готовности.","Размять банан, смешать с яйцом и овсянкой, обжарить небольшие оладьи.","Нарезать овощи, залить водой и варить с остальными ингредиентами до мягкости. Мясо и рыбу довести до полной готовности.","Нарезать овощи, залить водой и варить с остальными ингредиентами до мягкости. Мясо и рыбу довести до полной готовности.","Нарезать овощи, залить водой и варить с остальными ингредиентами до мягкости. Мясо и рыбу довести до полной готовности.","Нарезать овощи, залить водой и варить с остальными ингредиентами до мягкости. Мясо и рыбу довести до полной готовности.","Нарезать овощи, залить водой и варить с остальными ингредиентами до мягкости. Мясо и рыбу довести до полной готовности.","Нарезать овощи, залить водой и варить с остальными ингредиентами до мягкости. Мясо и рыбу довести до полной готовности.","Отварить крупу или картофель отдельно. Остальные ингредиенты приготовить на сковороде до полной готовности и соединить.","Отварить крупу или картофель отдельно. Остальные ингредиенты приготовить на сковороде до полной готовности и соединить.","Нарезать ингредиенты, обжарить лук при наличии, добавить остальные продукты и немного воды, тушить до готовности.","Отварить крупу или картофель отдельно. Остальные ингредиенты приготовить на сковороде до полной готовности и соединить.","Отварить крупу или картофель отдельно. Остальные ингредиенты приготовить на сковороде до полной готовности и соединить.","Нарезать ингредиенты, обжарить лук при наличии, добавить остальные продукты и немного воды, тушить до готовности.","Отварить макароны. Приготовить соус из остальных ингредиентов, довести мясо или рыбу до полной готовности и смешать.","Отварить макароны. Приготовить соус из остальных ингредиентов, довести мясо или рыбу до полной готовности и смешать.","Отварить макароны. Приготовить соус из остальных ингредиентов, довести мясо или рыбу до полной готовности и смешать.","Отварить макароны. Приготовить соус из остальных ингредиентов, довести мясо или рыбу до полной готовности и смешать.","Отварить крупу или картофель отдельно. Остальные ингредиенты приготовить на сковороде до полной готовности и соединить.","Отварить крупу или картофель отдельно. Остальные ингредиенты приготовить на сковороде до полной готовности и соединить.","Отварить крупу или картофель отдельно. Остальные ингредиенты приготовить на сковороде до полной готовности и соединить.","Отварить крупу или картофель отдельно. Остальные ингредиенты приготовить на сковороде до полной готовности и соединить.","Отварить крупу или картофель отдельно. Остальные ингредиенты приготовить на сковороде до полной готовности и соединить.","Отварить крупу или картофель отдельно. Остальные ингредиенты приготовить на сковороде до полной готовности и соединить.","Нарезать ингредиенты, обжарить лук при наличии, добавить остальные продукты и немного воды, тушить до готовности.","Нарезать ингредиенты, обжарить лук при наличии, добавить остальные продукты и немного воды, тушить до готовности.","Отварить картофель, размять с молоком. Рыбу или курицу приготовить отдельно до полной готовности.","Отварить картофель, размять с молоком. Рыбу или курицу приготовить отдельно до полной готовности.","Натереть картофель и лук, отжать жидкость, смешать с яйцом и обжарить небольшими порциями.","Нарезать ингредиенты, обжарить лук при наличии, добавить остальные продукты и немного воды, тушить до готовности.","Нарезать ингредиенты, обжарить лук при наличии, добавить остальные продукты и немного воды, тушить до готовности.","Нарезать ингредиенты, обжарить лук при наличии, добавить остальные продукты и немного воды, тушить до готовности.","Потушить лук и томаты, сделать углубления, добавить яйца и готовить под крышкой до схватывания. Подать с хлебом.","Промыть и нарезать овощи, добавить остальные готовые ингредиенты и перемешать с маслом.","Промыть и нарезать овощи, добавить остальные готовые ингредиенты и перемешать с маслом.","Отварить яйца и картофель, остудить, нарезать и смешать с йогуртом и луком.","Нарезать овощи, залить водой и варить с остальными ингредиентами до мягкости. Мясо и рыбу довести до полной готовности.","Нарезать ингредиенты, обжарить лук при наличии, добавить остальные продукты и немного воды, тушить до готовности."];
const dishes=[{"id":"dish-1","title":{"ru":"Овсяная каша с яблоком","en":"Apple oatmeal"},"slot":"breakfast","items":{"oats":60,"apple":100,"milk":200}},{"id":"dish-2","title":{"ru":"Овсянка с бананом","en":"Banana oatmeal"},"slot":"breakfast","items":{"oats":60,"banana":100,"milk":200}},{"id":"dish-3","title":{"ru":"Рисовая молочная каша","en":"Rice pudding"},"slot":"breakfast","items":{"rice":60,"milk":250}},{"id":"dish-4","title":{"ru":"Гречневая каша с молоком","en":"Buckwheat milk porridge"},"slot":"breakfast","items":{"buckwheat":70,"milk":200}},{"id":"dish-5","title":{"ru":"Йогурт с яблоком и овсянкой","en":"Apple yogurt oats"},"slot":"breakfast","items":{"yogurt":180,"apple":100,"oats":40}},{"id":"dish-6","title":{"ru":"Йогурт с бананом","en":"Banana yogurt bowl"},"slot":"breakfast","items":{"yogurt":200,"banana":120}},{"id":"dish-7","title":{"ru":"Яичница с томатами","en":"Tomato scrambled eggs"},"slot":"breakfast","items":{"egg":120,"tomato":100,"oil":5}},{"id":"dish-8","title":{"ru":"Омлет с молоком","en":"Milk omelette"},"slot":"breakfast","items":{"egg":120,"milk":50,"oil":5}},{"id":"dish-9","title":{"ru":"Гренки с яйцом","en":"French toast"},"slot":"breakfast","items":{"bread":100,"egg":60,"milk":50,"oil":5}},{"id":"dish-10","title":{"ru":"Картофельная тортилья","en":"Potato tortilla"},"slot":"breakfast","items":{"potato":180,"egg":120,"onion":30,"oil":10}},{"id":"dish-11","title":{"ru":"Овсянка на воде с яблоком","en":"Apple water porridge"},"slot":"breakfast","items":{"oats":70,"apple":120}},{"id":"dish-12","title":{"ru":"Овсянка на воде с бананом","en":"Banana water porridge"},"slot":"breakfast","items":{"oats":70,"banana":120}},{"id":"dish-13","title":{"ru":"Рисовая каша с яблоком","en":"Apple rice porridge"},"slot":"breakfast","items":{"rice":70,"apple":120}},{"id":"dish-14","title":{"ru":"Гречка с яблоком","en":"Apple buckwheat porridge"},"slot":"breakfast","items":{"buckwheat":70,"apple":120}},{"id":"dish-15","title":{"ru":"Тост с яйцом","en":"Egg toast"},"slot":"breakfast","items":{"bread":100,"egg":60,"oil":5}},{"id":"dish-16","title":{"ru":"Овсяные оладьи с бананом","en":"Banana oat pancakes"},"slot":"breakfast","items":{"oats":70,"banana":100,"egg":60,"oil":5}},{"id":"dish-17","title":{"ru":"Чечевичный суп","en":"Lentil soup"},"slot":"main","items":{"lentils":80,"potato":150,"carrot":80,"onion":40,"oil":5}},{"id":"dish-18","title":{"ru":"Гороховый суп","en":"Pea soup"},"slot":"main","items":{"peas":150,"potato":150,"carrot":60,"onion":40,"oil":5}},{"id":"dish-19","title":{"ru":"Фасолевый суп","en":"Bean soup"},"slot":"main","items":{"beans":150,"potato":150,"tomato":100,"onion":40,"oil":5}},{"id":"dish-20","title":{"ru":"Щи из свежей капусты","en":"Cabbage soup"},"slot":"main","items":{"cabbage":180,"potato":150,"carrot":60,"onion":40,"oil":5}},{"id":"dish-21","title":{"ru":"Куриный суп с рисом","en":"Chicken rice soup"},"slot":"main","items":{"chicken":120,"rice":50,"carrot":60,"onion":30}},{"id":"dish-22","title":{"ru":"Рыбный суп","en":"Fish soup"},"slot":"main","items":{"fish":150,"potato":180,"carrot":60,"onion":30}},{"id":"dish-23","title":{"ru":"Курица с гречкой","en":"Chicken with buckwheat"},"slot":"main","items":{"chicken":150,"buckwheat":80,"onion":40,"oil":10}},{"id":"dish-24","title":{"ru":"Курица с рисом","en":"Chicken with rice"},"slot":"main","items":{"chicken":150,"rice":80,"carrot":80,"oil":10}},{"id":"dish-25","title":{"ru":"Курица с картофелем","en":"Chicken and potatoes"},"slot":"main","items":{"chicken":150,"potato":250,"onion":40,"oil":10}},{"id":"dish-26","title":{"ru":"Рыба с картофелем","en":"Fish and potatoes"},"slot":"main","items":{"fish":150,"potato":250,"oil":10}},{"id":"dish-27","title":{"ru":"Рыба с рисом","en":"Fish with rice"},"slot":"main","items":{"fish":150,"rice":80,"carrot":80,"oil":10}},{"id":"dish-28","title":{"ru":"Рыба в томатном соусе","en":"Fish in tomato sauce"},"slot":"main","items":{"fish":150,"tomato":150,"onion":40,"oil":10}},{"id":"dish-29","title":{"ru":"Паста с томатным соусом","en":"Tomato pasta"},"slot":"main","items":{"pasta":100,"tomato":150,"onion":40,"oil":10}},{"id":"dish-30","title":{"ru":"Паста с курицей","en":"Chicken pasta"},"slot":"main","items":{"pasta":100,"chicken":150,"tomato":100,"oil":10}},{"id":"dish-31","title":{"ru":"Паста с рыбой","en":"Fish pasta"},"slot":"main","items":{"pasta":100,"fish":150,"tomato":100,"oil":10}},{"id":"dish-32","title":{"ru":"Паста с фасолью","en":"Pasta e fagioli"},"slot":"main","items":{"pasta":80,"beans":150,"tomato":100,"onion":40,"oil":5}},{"id":"dish-33","title":{"ru":"Рис с чечевицей","en":"Mujadara"},"slot":"main","items":{"rice":80,"lentils":70,"onion":60,"oil":10}},{"id":"dish-34","title":{"ru":"Рис с фасолью","en":"Rice and beans"},"slot":"main","items":{"rice":80,"beans":150,"tomato":100,"oil":10}},{"id":"dish-35","title":{"ru":"Рис с горошком","en":"Pea rice"},"slot":"main","items":{"rice":90,"peas":120,"carrot":80,"oil":10}},{"id":"dish-36","title":{"ru":"Жареный рис с яйцом","en":"Egg fried rice"},"slot":"main","items":{"rice":90,"egg":120,"peas":80,"oil":10}},{"id":"dish-37","title":{"ru":"Гречка с овощами","en":"Vegetable buckwheat"},"slot":"main","items":{"buckwheat":90,"carrot":100,"onion":50,"oil":10}},{"id":"dish-38","title":{"ru":"Гречка с яйцом","en":"Buckwheat with egg"},"slot":"main","items":{"buckwheat":90,"egg":120,"onion":40,"oil":10}},{"id":"dish-39","title":{"ru":"Тушёная капуста","en":"Braised cabbage"},"slot":"main","items":{"cabbage":300,"carrot":80,"onion":50,"tomato":100,"oil":10}},{"id":"dish-40","title":{"ru":"Капуста с курицей","en":"Chicken cabbage stew"},"slot":"main","items":{"cabbage":250,"chicken":150,"carrot":80,"oil":10}},{"id":"dish-41","title":{"ru":"Картофельное пюре с рыбой","en":"Fish with mashed potatoes"},"slot":"main","items":{"potato":250,"milk":60,"fish":150,"oil":10}},{"id":"dish-42","title":{"ru":"Картофельное пюре с курицей","en":"Chicken with mashed potatoes"},"slot":"main","items":{"potato":250,"milk":60,"chicken":150,"oil":10}},{"id":"dish-43","title":{"ru":"Драники","en":"Potato pancakes"},"slot":"main","items":{"potato":300,"egg":60,"onion":40,"oil":15}},{"id":"dish-44","title":{"ru":"Картофель с горошком","en":"Potato and pea stew"},"slot":"main","items":{"potato":250,"peas":150,"onion":40,"oil":10}},{"id":"dish-45","title":{"ru":"Чечевица в томатном соусе","en":"Tomato lentil stew"},"slot":"main","items":{"lentils":100,"tomato":150,"onion":50,"oil":10}},{"id":"dish-46","title":{"ru":"Фасоль в томатном соусе","en":"Tomato bean stew"},"slot":"main","items":{"beans":220,"tomato":150,"onion":50,"oil":10}},{"id":"dish-47","title":{"ru":"Шакшука","en":"Shakshuka"},"slot":"main","items":{"egg":120,"tomato":200,"onion":50,"oil":10,"bread":80}},{"id":"dish-48","title":{"ru":"Салат из капусты и моркови","en":"Cabbage carrot salad"},"slot":"main","items":{"cabbage":200,"carrot":100,"apple":80,"oil":10}},{"id":"dish-49","title":{"ru":"Салат с фасолью","en":"Bean salad"},"slot":"main","items":{"beans":180,"tomato":150,"onion":30,"oil":10}},{"id":"dish-50","title":{"ru":"Салат с яйцом и картофелем","en":"Egg potato salad"},"slot":"main","items":{"egg":120,"potato":200,"yogurt":50,"onion":20}},{"id":"dish-51","title":{"ru":"Рисовый суп с томатами","en":"Tomato rice soup"},"slot":"main","items":{"rice":70,"tomato":200,"carrot":80,"onion":40,"oil":5}},{"id":"dish-52","title":{"ru":"Овощное рагу","en":"Vegetable stew"},"slot":"main","items":{"potato":200,"cabbage":150,"carrot":80,"tomato":100,"onion":40,"oil":10}}];
for(const d of dishes){add(d.id,d.slot,d.items);Object.assign(catalog.at(-1),{title:d.title,steps:preparation[Number(d.id.split('-')[1])-1],equipment:d.id==='dish-6'||d.id==='dish-5'||d.id==='dish-48'||d.id==='dish-49'?[]:['stove']});}
export function familyPlan({members,days,budget,pantry={},offers,stores,maxStores=2,meals={breakfast:'family',lunch:'family',dinner:'family'},likes=[],dislikes=[],equipment=['stove']}){
if(!members.length||!stores.length||!Number.isInteger(days)||days<1||days>7||!Number.isFinite(budget)||budget<0)return {status:'invalid'};
if(members.some(m=>m.age<3||!Number.isFinite(m.portion)||m.portion<=0||m.portion>2))return {status:'unsupported'};
const portions=members.reduce((s,m)=>s+m.portion,0);
const slots=Object.entries(meals).filter(([k,v])=>['breakfast','lunch','dinner'].includes(k)&&(v==='family'||v==='solo'));if(!slots.length)return {status:'invalid'};
const compatible=(r,m)=>!(m.allergies||[]).some(a=>r.allergens.includes(a))&&!(m.excluded||[]).some(a=>Object.hasOwn(r.items,a))&&(!m.diet||m.diet==='any'||(m.diet==='pescatarian'?!Object.hasOwn(r.items,'chicken'):r.tags.includes(m.diet)));
const pools=slots.map(([k,v])=>catalog.filter(r=>r.slot===(k==='breakfast'?'breakfast':'main')&&r.equipment.every(e=>equipment.includes(e))&&(v==='solo'?[members[0]]:members).every(m=>compatible(r,m))));
const missingMeals=slots.filter((_,i)=>!pools[i].length).map(([k])=>k);
if(missingMeals.length)return {status:'noRecipes',missingMeals,available:pools.map(p=>p.length)};
const cost=r=>Object.entries(r.items).reduce((s,[id,g])=>s+Math.min(...offers.filter(o=>o.id===id&&stores.includes(o.store)).map(o=>o.cents/o.pack))*g*portions,0);
for(const p of pools)p.sort((a,b)=>Number(dislikes.includes(a.id))-Number(dislikes.includes(b.id))||Number(likes.includes(b.id))-Number(likes.includes(a.id))||cost(a)-cost(b));
let best=null, cheapest=null;
for(let width=1;width<=Math.min(12,...pools.map(p=>p.length));width++){
const menu=Array.from({length:days},(_,i)=>slots.map(([k,v],j)=>({...pools[j][(i+j)%Math.min(width,pools[j].length)],meal:k,portions:v==='solo'?members[0].portion:portions})));
const need={};for(const day of menu)for(const recipe of day)for(const [id,g] of Object.entries(recipe.items))need[id]=(need[id]||0)+g*recipe.portions;
for(const id in need)need[id]=Math.max(0,Math.ceil(need[id]-(pantry[id]||0)));
const basket=optimize(need,offers,stores,maxStores);if(!basket)continue;
const candidate={menu,need,basket,containsDisliked:menu.flat().some(r=>dislikes.includes(r.id)),variety:new Set(menu.flat().map(r=>r.id)).size};if(!cheapest||basket.total<cheapest.basket.total)cheapest=candidate;
if(basket.total<=budget&&(!best||candidate.variety>best.variety||candidate.variety===best.variety&&basket.total<best.basket.total))best=candidate;
}return best?{status:'ok',...best}:cheapest?{status:'overBudget',...cheapest}:{status:'noPrices'};
}
for(const [id,slot,ru,en,items,equipment,steps] of [["cold-apple","breakfast","Яблоко с бананом","Apple and banana bowl",{"apple":180,"banana":180},[],"Нарезать фрукты и перемешать."],["cold-beans","main","Салат из фасоли и моркови","Bean and carrot salad",{"beans":220,"carrot":100,"oil":10},[],"Промыть готовую консервированную фасоль, натереть морковь, смешать с маслом."],["micro-oats","breakfast","Овсянка с бананом","Microwave banana oats",{"oats":80,"banana":120},["microwave"],"Добавить 200 мл воды к овсянке в глубокой миске, готовить в микроволновке до мягкости, перемешать с бананом."],["micro-potato","main","Картофель с фасолью","Microwave potato with beans",{"potato":300,"beans":180,"oil":10},["microwave"],"Проколоть картофель, готовить в микроволновке до мягкости, разрезать и добавить промытую готовую консервированную фасоль и масло."],["oven-potato","main","Запечённый картофель с морковью","Roasted potatoes and carrots",{"potato":300,"carrot":150,"oil":15},["oven"],"Нарезать овощи, смешать с маслом и запекать при 200 °C до мягкости."],["oven-oats","breakfast","Запечённая овсянка с яблоком","Baked apple oats",{"oats":80,"apple":150},["oven"],"Смешать овсянку с яблоком и 180 мл воды, запекать при 180 °C до мягкости."]]){add(id,slot,items);Object.assign(catalog.at(-1),{title:{ru,en},equipment,steps});}

for(const [id,slot,ru,en,items,equipment,steps] of [["cold-yogurt","breakfast","Йогурт с яблоком","Apple yogurt",{"yogurt":200,"apple":150},[],"Нарезать яблоко и смешать с йогуртом."],["cold-bread","breakfast","Хлеб с томатами","Tomato bread",{"bread":100,"tomato":150,"oil":10},[],"Нарезать томаты, выложить на хлеб, добавить масло."],["cold-peas","main","Салат с горошком и капустой","Pea cabbage salad",{"peas":180,"cabbage":150,"oil":10},[],"Смешать готовый консервированный горошек с нарезанной капустой и маслом."],["cold-tomato","main","Салат из томатов и фасоли","Tomato bean salad",{"tomato":200,"beans":200,"oil":10},[],"Смешать томаты с промытой консервированной фасолью и маслом."],["micro-rice","main","Рис с горошком","Microwave rice with peas",{"rice":90,"peas":150,"oil":10},["microwave"],"Приготовить рис с водой в подходящей посуде по инструкции упаковки, добавить готовый горошек."],["oven-rice","breakfast","Рисовая запеканка с яблоком","Baked apple rice",{"rice":70,"apple":150},["oven"],"Запекать рис с яблоком и водой под крышкой до мягкости."]]){add(id,slot,items);Object.assign(catalog.at(-1),{title:{ru,en},equipment,steps});}

// Original TastyBudget recipes; no third-party recipe text.
for (const d of [
  {
    "id": "dish-65",
    "slot": "breakfast",
    "title": {
      "ru": "Ржаной хлеб с яйцом и томатом",
      "en": "Egg and tomato rye toast",
      "lv": "Rudzu maize ar olu un tomātu"
    },
    "items": {
      "bread": 80,
      "egg": 120,
      "tomato": 100
    },
    "equipment": [
      "stove"
    ],
    "steps": "Отварить яйца 10 минут, очистить, нарезать и выложить на хлеб с томатом."
  },
  {
    "id": "dish-66",
    "slot": "breakfast",
    "title": {
      "ru": "Овсянка с йогуртом и бананом",
      "en": "Banana overnight oats",
      "lv": "Auzu pārslas ar banānu un jogurtu"
    },
    "items": {
      "oats": 60,
      "yogurt": 180,
      "banana": 100
    },
    "equipment": [],
    "steps": "Смешать хлопья с йогуртом, оставить в холодильнике на ночь, утром добавить банан."
  },
  {
    "id": "dish-67",
    "slot": "breakfast",
    "title": {
      "ru": "Яблочные овсяные оладьи",
      "en": "Apple oat fritters",
      "lv": "Ābolu un auzu pankūkas"
    },
    "items": {
      "oats": 60,
      "apple": 120,
      "egg": 60,
      "oil": 8
    },
    "equipment": [
      "stove"
    ],
    "steps": "Натереть яблоко, смешать с яйцом и хлопьями, оставить на 10 минут, жарить небольшие оладьи по 3 минуты с каждой стороны до готовности."
  },
  {
    "id": "dish-68",
    "slot": "breakfast",
    "title": {
      "ru": "Омлет с горошком",
      "en": "Pea omelette",
      "lv": "Omlete ar zirņiem"
    },
    "items": {
      "egg": 120,
      "peas": 80,
      "milk": 40,
      "oil": 5
    },
    "equipment": [
      "stove"
    ],
    "steps": "Прогреть готовый горошек в масле, залить взбитыми яйцами с молоком, готовить под крышкой до полного схватывания."
  },
  {
    "id": "dish-69",
    "slot": "breakfast",
    "title": {
      "ru": "Горячие яблочные гренки",
      "en": "Apple French toast",
      "lv": "Ābolu grauzdiņi"
    },
    "items": {
      "bread": 80,
      "apple": 120,
      "egg": 60,
      "milk": 40,
      "oil": 8
    },
    "equipment": [
      "stove"
    ],
    "steps": "Обмакнуть хлеб в яйцо с молоком, обжарить с обеих сторон до готовности; отдельно потушить яблоко 5 минут и выложить сверху."
  },
  {
    "id": "dish-70",
    "slot": "breakfast",
    "title": {
      "ru": "Запечённый банан с овсянкой",
      "en": "Baked banana oats",
      "lv": "Ceptas auzu pārslas ar banānu"
    },
    "items": {
      "banana": 120,
      "oats": 70,
      "milk": 150
    },
    "equipment": [
      "oven"
    ],
    "steps": "Размять банан, смешать с молоком и хлопьями, запекать в форме при 180 °C около 25 минут."
  },
  {
    "id": "dish-71",
    "slot": "breakfast",
    "title": {
      "ru": "Тост с фасолевой пастой",
      "en": "Bean spread toast",
      "lv": "Maize ar pupiņu smēriņu"
    },
    "items": {
      "bread": 100,
      "beans": 120,
      "oil": 8,
      "tomato": 80
    },
    "equipment": [],
    "steps": "Размять промытую консервированную фасоль с маслом, намазать на хлеб и добавить томат."
  },
  {
    "id": "dish-72",
    "slot": "breakfast",
    "title": {
      "ru": "Рисовая запеканка с бананом",
      "en": "Banana rice bake",
      "lv": "Rīsu sacepums ar banānu"
    },
    "items": {
      "rice": 70,
      "banana": 120,
      "milk": 220,
      "egg": 60
    },
    "equipment": [
      "oven"
    ],
    "steps": "Рис запекать с молоком под крышкой при 180 °C до мягкости, вмешать банан и яйцо, запекать без крышки до схватывания."
  },
  {
    "id": "dish-73",
    "slot": "breakfast",
    "title": {
      "ru": "Морковно-яблочная овсянка",
      "en": "Carrot apple oatmeal",
      "lv": "Auzu putra ar burkānu un ābolu"
    },
    "items": {
      "oats": 65,
      "carrot": 60,
      "apple": 100,
      "milk": 200
    },
    "equipment": [
      "stove"
    ],
    "steps": "Натереть морковь, варить с молоком и хлопьями 8–10 минут, добавить тёртое яблоко."
  },
  {
    "id": "dish-74",
    "slot": "breakfast",
    "title": {
      "ru": "Яичный салат на хлебе",
      "en": "Egg salad sandwich",
      "lv": "Maize ar olu salātiem"
    },
    "items": {
      "egg": 120,
      "bread": 90,
      "yogurt": 40,
      "onion": 10
    },
    "equipment": [
      "stove"
    ],
    "steps": "Отварить яйца 10 минут, остудить, измельчить с луком и йогуртом, выложить на хлеб."
  },
  {
    "id": "dish-75",
    "slot": "main",
    "title": {
      "ru": "Запечённая курица с капустой",
      "en": "Roast chicken and cabbage",
      "lv": "Cepta vista ar kāpostiem"
    },
    "items": {
      "chicken": 160,
      "cabbage": 220,
      "carrot": 80,
      "oil": 10
    },
    "equipment": [
      "oven"
    ],
    "steps": "Нарезать овощи, смешать с маслом, сверху положить курицу; запекать при 200 °C до мягкости овощей и 74 °C внутри курицы."
  },
  {
    "id": "dish-76",
    "slot": "main",
    "title": {
      "ru": "Рыба с морковью в духовке",
      "en": "Oven fish with carrots",
      "lv": "Cepta zivs ar burkāniem"
    },
    "items": {
      "fish": 160,
      "carrot": 150,
      "potato": 200,
      "oil": 10
    },
    "equipment": [
      "oven"
    ],
    "steps": "Картофель и морковь запекать при 200 °C 25 минут, добавить рыбу и готовить до 63 °C внутри."
  },
  {
    "id": "dish-77",
    "slot": "main",
    "title": {
      "ru": "Картофельная запеканка с яйцом",
      "en": "Potato egg casserole",
      "lv": "Kartupeļu un olu sacepums"
    },
    "items": {
      "potato": 250,
      "egg": 120,
      "milk": 80,
      "oil": 8
    },
    "equipment": [
      "oven"
    ],
    "steps": "Тонко нарезать картофель, запекать с маслом под крышкой до мягкости, залить яйцами с молоком и запекать до схватывания."
  },
  {
    "id": "dish-78",
    "slot": "main",
    "title": {
      "ru": "Капустные оладьи",
      "en": "Cabbage fritters",
      "lv": "Kāpostu pankūkas"
    },
    "items": {
      "cabbage": 220,
      "egg": 120,
      "oats": 40,
      "oil": 12
    },
    "equipment": [
      "stove"
    ],
    "steps": "Мелко нашинковать капусту, смешать с яйцами и хлопьями, оставить на 10 минут, жарить тонкие оладьи до готовности."
  },
  {
    "id": "dish-79",
    "slot": "main",
    "title": {
      "ru": "Чечевичные котлеты",
      "en": "Lentil patties",
      "lv": "Lēcu kotletes"
    },
    "items": {
      "lentils": 100,
      "oats": 40,
      "onion": 40,
      "oil": 12
    },
    "equipment": [
      "stove"
    ],
    "steps": "Отварить чечевицу до мягкости, слить воду, размять с луком и хлопьями, сформировать котлеты и обжарить."
  },
  {
    "id": "dish-80",
    "slot": "main",
    "title": {
      "ru": "Фасолевые котлеты",
      "en": "Bean patties",
      "lv": "Pupiņu kotletes"
    },
    "items": {
      "beans": 200,
      "oats": 45,
      "onion": 40,
      "oil": 12
    },
    "equipment": [
      "stove"
    ],
    "steps": "Размять промытую консервированную фасоль, добавить лук и хлопья, сформировать котлеты, обжарить до румяной корочки."
  },
  {
    "id": "dish-81",
    "slot": "main",
    "title": {
      "ru": "Гречка с чечевицей",
      "en": "Buckwheat and lentils",
      "lv": "Griķi ar lēcām"
    },
    "items": {
      "buckwheat": 75,
      "lentils": 65,
      "onion": 40,
      "carrot": 80,
      "oil": 10
    },
    "equipment": [
      "stove"
    ],
    "steps": "Отдельно отварить гречку и чечевицу по инструкции, обжарить лук и морковь, соединить и прогреть."
  },
  {
    "id": "dish-82",
    "slot": "main",
    "title": {
      "ru": "Куриный суп с макаронами",
      "en": "Chicken noodle soup",
      "lv": "Vistas zupa ar makaroniem"
    },
    "items": {
      "chicken": 130,
      "pasta": 60,
      "carrot": 80,
      "onion": 40
    },
    "equipment": [
      "stove"
    ],
    "steps": "Варить курицу с луком и морковью до 74 °C внутри, добавить макароны и варить по инструкции."
  },
  {
    "id": "dish-83",
    "slot": "main",
    "title": {
      "ru": "Картофельный суп с молоком",
      "en": "Creamy potato soup",
      "lv": "Kartupeļu zupa ar pienu"
    },
    "items": {
      "potato": 250,
      "carrot": 80,
      "milk": 150,
      "onion": 40
    },
    "equipment": [
      "stove"
    ],
    "steps": "Отварить нарезанные овощи в небольшом количестве воды, размять, добавить молоко и прогреть."
  },
  {
    "id": "dish-84",
    "slot": "main",
    "title": {
      "ru": "Морковно-чечевичный суп-пюре",
      "en": "Carrot lentil soup",
      "lv": "Burkānu un lēcu biezzupa"
    },
    "items": {
      "carrot": 200,
      "lentils": 80,
      "onion": 40,
      "oil": 8
    },
    "equipment": [
      "stove"
    ],
    "steps": "Потушить лук в масле, добавить морковь, чечевицу и воду, варить до мягкости, размять."
  },
  {
    "id": "dish-85",
    "slot": "main",
    "title": {
      "ru": "Рисовая запеканка с рыбой",
      "en": "Fish rice casserole",
      "lv": "Rīsu un zivju sacepums"
    },
    "items": {
      "rice": 80,
      "fish": 150,
      "milk": 100,
      "egg": 60
    },
    "equipment": [
      "oven"
    ],
    "steps": "Запечь рис с водой под крышкой до мягкости, добавить кусочки рыбы и смесь яйца с молоком, запекать до готовности яйца и рыбы (63 °C)."
  },
  {
    "id": "dish-86",
    "slot": "main",
    "title": {
      "ru": "Паста с горошком и яйцом",
      "en": "Pea and egg pasta",
      "lv": "Makaroni ar zirņiem un olu"
    },
    "items": {
      "pasta": 90,
      "peas": 120,
      "egg": 120,
      "oil": 8
    },
    "equipment": [
      "stove"
    ],
    "steps": "Отварить макароны, отдельно приготовить яйца до схватывания, добавить горошек и макароны, перемешать."
  },
  {
    "id": "dish-87",
    "slot": "main",
    "title": {
      "ru": "Макароны с тушёной капустой",
      "en": "Cabbage pasta",
      "lv": "Makaroni ar sautētiem kāpostiem"
    },
    "items": {
      "pasta": 90,
      "cabbage": 200,
      "onion": 50,
      "oil": 10
    },
    "equipment": [
      "stove"
    ],
    "steps": "Отварить макароны, потушить нашинкованную капусту с луком и маслом до мягкости, соединить."
  },
  {
    "id": "dish-88",
    "slot": "main",
    "title": {
      "ru": "Картофель с фасолью в томате",
      "en": "Tomato bean potatoes",
      "lv": "Kartupeļi ar pupiņām tomātu mērcē"
    },
    "items": {
      "potato": 250,
      "beans": 160,
      "tomato": 150,
      "onion": 40,
      "oil": 10
    },
    "equipment": [
      "stove"
    ],
    "steps": "Отварить картофель, потушить лук и томаты 10 минут, добавить промытую фасоль и картофель, прогреть."
  },
  {
    "id": "dish-89",
    "slot": "main",
    "title": {
      "ru": "Рис с капустой и чечевицей",
      "en": "Cabbage lentil rice",
      "lv": "Rīsi ar kāpostiem un lēcām"
    },
    "items": {
      "rice": 70,
      "cabbage": 180,
      "lentils": 60,
      "oil": 10
    },
    "equipment": [
      "stove"
    ],
    "steps": "Отварить рис и чечевицу отдельно, потушить капусту с маслом и водой, соединить."
  },
  {
    "id": "dish-90",
    "slot": "main",
    "title": {
      "ru": "Куриные котлеты с овсянкой",
      "en": "Chicken oat patties",
      "lv": "Vistas un auzu kotletes"
    },
    "items": {
      "chicken": 160,
      "oats": 40,
      "egg": 60,
      "onion": 30,
      "oil": 10
    },
    "equipment": [
      "stove"
    ],
    "steps": "Мелко порубить курицу, смешать с яйцом, луком и хлопьями, сформировать котлеты и жарить до 74 °C внутри."
  },
  {
    "id": "dish-91",
    "slot": "main",
    "title": {
      "ru": "Рыбные котлеты с картофелем",
      "en": "Fish potato cakes",
      "lv": "Zivju un kartupeļu kotletes"
    },
    "items": {
      "fish": 150,
      "potato": 180,
      "egg": 60,
      "oil": 12
    },
    "equipment": [
      "stove"
    ],
    "steps": "Отварить картофель и рыбу до готовности, размять, смешать с яйцом, сформировать котлеты и обжарить до схватывания яйца."
  },
  {
    "id": "dish-92",
    "slot": "main",
    "title": {
      "ru": "Гороховое пюре с луком",
      "en": "Pea mash with onions",
      "lv": "Zirņu biezenis ar sīpoliem"
    },
    "items": {
      "peas": 250,
      "potato": 150,
      "onion": 50,
      "oil": 10
    },
    "equipment": [
      "stove"
    ],
    "steps": "Отварить картофель, добавить готовый горошек, прогреть и размять; подать с обжаренным луком."
  },
  {
    "id": "dish-93",
    "slot": "main",
    "title": {
      "ru": "Тёплый салат из гречки и фасоли",
      "en": "Warm buckwheat bean salad",
      "lv": "Silti griķu un pupiņu salāti"
    },
    "items": {
      "buckwheat": 80,
      "beans": 150,
      "tomato": 100,
      "oil": 10
    },
    "equipment": [
      "stove"
    ],
    "steps": "Отварить гречку, добавить промытую фасоль, нарезанный томат и масло, перемешать."
  },
  {
    "id": "dish-94",
    "slot": "main",
    "title": {
      "ru": "Салат из яблока и горошка",
      "en": "Apple pea salad",
      "lv": "Ābolu un zirņu salāti"
    },
    "items": {
      "apple": 120,
      "peas": 180,
      "carrot": 80,
      "yogurt": 80
    },
    "equipment": [],
    "steps": "Натереть морковь, нарезать яблоко, добавить готовый горошек и йогурт."
  },
  {
    "id": "dish-95",
    "slot": "main",
    "title": {
      "ru": "Холодный томатный суп с йогуртом",
      "en": "Cold tomato yogurt soup",
      "lv": "Aukstā tomātu un jogurta zupa"
    },
    "items": {
      "tomato": 250,
      "yogurt": 180,
      "bread": 80,
      "onion": 15
    },
    "equipment": [],
    "steps": "Мелко нарезать томаты и лук, смешать с йогуртом и небольшим количеством холодной воды, подать с хлебом."
  },
  {
    "id": "dish-96",
    "slot": "main",
    "title": {
      "ru": "Салат из фасоли с яблоком",
      "en": "Bean apple salad",
      "lv": "Pupiņu un ābolu salāti"
    },
    "items": {
      "beans": 200,
      "apple": 100,
      "cabbage": 100,
      "oil": 10
    },
    "equipment": [],
    "steps": "Промыть фасоль, нашинковать капусту, нарезать яблоко и перемешать с маслом."
  },
  {
    "id": "dish-97",
    "slot": "main",
    "title": {
      "ru": "Картофель с яйцом в микроволновке",
      "en": "Microwave potato and egg bowl",
      "lv": "Kartupeļi ar olu mikroviļņu krāsnī"
    },
    "items": {
      "potato": 250,
      "egg": 120,
      "oil": 8
    },
    "equipment": [
      "microwave"
    ],
    "steps": "Нарезать картофель кубиками, готовить с водой под неплотной крышкой до мягкости. Слить воду, добавить взбитые яйца и масло, готовить короткими интервалами, перемешивая, до полного схватывания."
  },
  {
    "id": "dish-98",
    "slot": "main",
    "title": {
      "ru": "Чечевица с морковью в микроволновке",
      "en": "Microwave lentils and carrots",
      "lv": "Lēcas ar burkāniem mikroviļņu krāsnī"
    },
    "items": {
      "lentils": 100,
      "carrot": 120,
      "oil": 10
    },
    "equipment": [
      "microwave"
    ],
    "steps": "Промыть красную чечевицу, добавить мелко нарезанную морковь и воду в глубокую подходящую посуду, готовить под неплотной крышкой до мягкости, доливая воду при необходимости."
  },
  {
    "id": "dish-99",
    "slot": "main",
    "title": {
      "ru": "Запечённая капуста с фасолью",
      "en": "Roasted cabbage and beans",
      "lv": "Cepti kāposti ar pupiņām"
    },
    "items": {
      "cabbage": 250,
      "beans": 180,
      "oil": 12,
      "onion": 40
    },
    "equipment": [
      "oven"
    ],
    "steps": "Нарезать капусту и лук, смешать с маслом, запекать при 200 °C до мягкости, добавить готовую фасоль на последние 10 минут."
  },
  {
    "id": "dish-100",
    "slot": "main",
    "title": {
      "ru": "Овощная запеканка с гречкой",
      "en": "Buckwheat vegetable bake",
      "lv": "Griķu un dārzeņu sacepums"
    },
    "items": {
      "buckwheat": 80,
      "carrot": 100,
      "cabbage": 150,
      "oil": 10
    },
    "equipment": [
      "oven"
    ],
    "steps": "Промыть гречку, смешать с нарезанными овощами и водой по инструкции крупы, запекать под крышкой при 190 °C до мягкости."
  }
]) { add(d.id,d.slot,d.items); Object.assign(catalog.at(-1),d); }
