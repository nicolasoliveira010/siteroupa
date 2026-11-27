
document.addEventListener('DOMContentLoaded',()=>{
 const grid=document.getElementById('catalog-grid');if(!grid)return;
 const params=new URLSearchParams(location.search);let q=params.get('q')||'',gender=params.get('gender')||'',sale=params.get('sale')==='1',sort=params.get('sort')||'';
 document.getElementById('search-filter').value=q;
 const render=()=>{let list=[...PRODUCTS];let query=document.getElementById('search-filter').value.toLowerCase();let g=document.getElementById('gender-filter').value;let cat=document.getElementById('category-filter').value;let size=document.getElementById('size-filter').value;let onlySale=document.getElementById('sale-filter').checked;let min=Number(document.getElementById('min-price').value)||0,max=Number(document.getElementById('max-price').value)||Infinity;
 list=list.filter(p=>(!query||p.name.toLowerCase().includes(query)||p.category.toLowerCase().includes(query))&&(!g||p.gender===g||p.gender==='Unissex')&&(!cat||p.category===cat)&&(!size||p.sizes.includes(size))&&(!onlySale||p.sale>0)&&(!sale||p.sale>0)&&(p.sale||p.price)>=min&&(p.sale||p.price)<=max);
 let order=document.getElementById('sort-filter').value;if(order==='low')list.sort((a,b)=>(a.sale||a.price)-(b.sale||b.price));if(order==='high')list.sort((a,b)=>(b.sale||b.price)-(a.sale||a.price));if(order==='new')list.sort((a,b)=>b.id-a.id);
 grid.innerHTML=list.length?list.map(productCard).join(''):'<div class="empty-state"><h2>Nenhum produto encontrado</h2><p>Tente alterar os filtros da sua busca.</p></div>';document.getElementById('result-count').textContent=`${list.length} produtos`;
 };
 if(gender)document.getElementById('gender-filter').value=gender;if(sale)document.getElementById('sale-filter').checked=true;if(sort)document.getElementById('sort-filter').value=sort;
 ['search-filter','gender-filter','category-filter','size-filter','sale-filter','min-price','max-price','sort-filter'].forEach(id=>document.getElementById(id).addEventListener('input',render));
 document.getElementById('clear-filters').onclick=()=>{['search-filter','gender-filter','category-filter','size-filter','min-price','max-price'].forEach(id=>document.getElementById(id).value='');document.getElementById('sale-filter').checked=false;document.getElementById('sort-filter').value='';render()};render();
});
