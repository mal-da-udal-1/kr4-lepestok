export const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
export const cartTotal = cart => cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
export const cartCount = cart => cart.reduce((sum, item) => sum + item.quantity, 0);
export const deliveryCost = total => total >= 5000 || total === 0 ? 0 : 490;
export function filterProducts(products, {search='',type='',occasion='',min=0,max=10000,sort='popular'} = {}) {
  return products.filter(p => (!search || (p.name+' '+p.subtitle+' '+p.type).toLocaleLowerCase('ru').includes(search.toLocaleLowerCase('ru').trim())) && (!type || p.type===type) && (!occasion || p.occasion.includes(occasion)) && p.price>=min && p.price<=max).sort((a,b)=>sort==='asc'?a.price-b.price:sort==='desc'?b.price-a.price:b.popularity-a.popularity);
}
export function bouquetTotal(flowers, counts, wrap, card) { return flowers.reduce((sum,f)=>sum+f.price*(counts[f.id]||0),0) + wrap.price + (card?100:0); }
export function addCartItem(cart, item) { const existing=cart.find(x=>x.id===item.id); return existing?cart.map(x=>x.id===item.id?{...x,quantity:Math.min(99,x.quantity+1)}:x):[...cart,{...item,quantity:1}]; }
export function localDate() { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
export function validDelivery(date, slot, now = new Date()) { if (!date || !slot) return false; const [y,m,d]=date.split('-').map(Number); const hour=Number(slot.split(':')[0]); return new Date(y,m-1,d,hour)>now; }
