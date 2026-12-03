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
for(const grain of ['oats','rice','buckwheat'])for(const fruit of ['apple','banana'])for(const liquid of ['milk','water','yogurt'])add(grain+'-'+fruit+'-'+liquid,'breakfast',{[grain]:75,[fruit]:100,...(liquid==='water'?{}:{[liquid]:180})});
for(const grain of ['rice','potato','pasta','buckwheat'])for(const protein of ['lentils','beans','chicken','fish','peas','egg'])for(const veg of ['carrot','cabbage','tomato','onion'])add(grain+'-'+protein+'-'+veg,'main',{[grain]:grain==='potato'?250:100,[protein]:protein==='chicken'||protein==='fish'?150:90,[veg]:120,oil:10});
export function familyPlan({members,days,budget,pantry={},offers,stores,maxStores=2,meals={breakfast:'family',lunch:'family',dinner:'family'},likes=[],dislikes=[],equipment=['stove']}){
if(!members.length||!stores.length||!Number.isInteger(days)||days<1||days>7||!Number.isFinite(budget)||budget<0)return {status:'invalid'};
if(members.some(m=>m.age<3||!Number.isFinite(m.portion)||m.portion<=0||m.portion>2))return {status:'unsupported'};
const allowed=catalog.filter(r=>!dislikes.includes(r.id)&&equipment.includes('stove')&&members.every(m=>!(m.allergies||[]).some(a=>r.allergens.includes(a))&&!(m.excluded||[]).some(a=>Object.hasOwn(r.items,a))&&(!m.diet||m.diet==='any'||(m.diet==='pescatarian'?!Object.hasOwn(r.items,'chicken'):r.tags.includes(m.diet)))));
const portions=members.reduce((s,m)=>s+m.portion,0); const slots=Object.entries(meals).filter(([k,v])=>v==='family'||v==='solo'); if(!slots.length)return {status:'invalid'};
const pools=['breakfast','main'].map(slot=>allowed.filter(r=>r.slot===slot));if(slots.some(([k])=>!pools[k==='breakfast'?0:1].length))return {status:'noRecipes'};
const cost=r=>Object.entries(r.items).reduce((s,[id,g])=>s+Math.min(...offers.filter(o=>o.id===id&&stores.includes(o.store)).map(o=>o.cents/o.pack))*g*portions,0);
for(const p of pools)p.sort((a,b)=>Number(likes.includes(b.id))-Number(likes.includes(a.id))||cost(a)-cost(b));
let best=null, cheapest=null;
for(let width=1;width<=Math.min(12,...slots.map(([k])=>pools[k==='breakfast'?0:1].length));width++){
const menu=Array.from({length:days},(_,i)=>slots.map(([k,v],j)=>({...pools[k==='breakfast'?0:1][(i*slots.length+j)%width],meal:k,portions:v==='solo'?members[0].portion:portions})));
const need={};for(const day of menu)for(const recipe of day)for(const [id,g] of Object.entries(recipe.items))need[id]=(need[id]||0)+g*recipe.portions;
for(const id in need)need[id]=Math.max(0,Math.ceil(need[id]-(pantry[id]||0)));
const basket=optimize(need,offers,stores,maxStores);if(!basket)continue;
const candidate={menu,need,basket,variety:new Set(menu.flat().map(r=>r.id)).size};if(!cheapest||basket.total<cheapest.basket.total)cheapest=candidate;
if(basket.total<=budget&&(!best||candidate.variety>best.variety||candidate.variety===best.variety&&basket.total<best.basket.total))best=candidate;
}return best?{status:'ok',...best}:cheapest?{status:'overBudget',...cheapest}:{status:'noPrices'};
}