import test from 'node:test';
import assert from 'node:assert/strict';
import {products,flowers,wraps} from '../src/data.js';
import {cartTotal,cartCount,deliveryCost,filterProducts,bouquetTotal,addCartItem,validDelivery} from '../src/logic.js';

test('Добавление одинакового букета объединяет позиции и считает сумму',()=>{
 let cart=addCartItem([],products[0]);cart=addCartItem(cart,products[0]);cart=addCartItem(cart,products[2]);
 assert.equal(cart.length,2);assert.equal(cartCount(cart),3);assert.equal(cartTotal(cart),10700);
});
test('Стоимость доставки меняется на границе бесплатной доставки',()=>{
 assert.equal(deliveryCost(4900),490);assert.equal(deliveryCost(5000),0);assert.equal(deliveryCost(0),0);
});
test('Фильтры работают одновременно, поиск не зависит от регистра',()=>{
 const result=filterProducts(products,{type:'Розы',occasion:'День рождения',min:4000,max:5000,sort:'asc'});
 assert.deepEqual(result.map(p=>p.id),['p5','p4']);
 assert.deepEqual(filterProducts(products,{search:'ПИОНОВОЕ'}).map(p=>p.id),['p2']);
 assert.equal(filterProducts(products,{type:'Пионы',max:3000}).length,0);
});
test('Сортировка по цене и популярности',()=>{
 const ascending=filterProducts(products,{sort:'asc'});assert.equal(ascending[0].price,2900);
 const descending=filterProducts(products,{sort:'desc'});assert.equal(descending[0].price,7100);
 assert.equal(filterProducts(products)[0].popularity,98);
});
test('Конструктор учитывает стебли, упаковку и открытку',()=>{
 assert.equal(bouquetTotal(flowers,{rose:3,peony:2,eustoma:2},wraps[1],true),2560);
 assert.equal(bouquetTotal(flowers,{tulip:5},wraps[2],false),800);
});
test('Разные персональные композиции остаются отдельными позициями',()=>{
 const a={id:'custom-a',price:800}, b={id:'custom-b',price:800};
 const cart=addCartItem(addCartItem([],a),b);assert.equal(cart.length,2);
});
test('Прошедшие дата и интервал доставки недоступны',()=>{
 const now=new Date(2026,10,18,13,30);
 assert.equal(validDelivery('2026-11-18','12:00–15:00',now),false);
 assert.equal(validDelivery('2026-11-18','15:00–18:00',now),true);
 assert.equal(validDelivery('2026-11-19','09:00–12:00',now),true);
 assert.equal(validDelivery('2026-11-17','18:00–21:00',now),false);
 assert.equal(validDelivery('','',now),false);
});
