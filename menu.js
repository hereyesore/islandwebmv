// Site menu for every service page. Load it right after the page header.
// To add a service: add one line to S, then a card on the home page.
(()=>{
const S=[
['/shopper/',{en:['Island shopper','Groceries, store pickups and winter mainland runs'],pt:['Compras na ilha','Mercado, retirada em lojas e compras no continente no inverno'],es:['Compras en la isla','Supermercado, recogidas en tiendas y compras en el continente en invierno']}],
['/cleaning/',{en:['Rental cleanings','A cleaner between guests, with photos when it\'s ready'],pt:['Limpeza de casas de aluguel','Limpeza entre hóspedes, com fotos quando está pronta'],es:['Limpieza de casas de alquiler','Limpieza entre huéspedes, con fotos cuando está lista']}],
['/find-a-pro/',{en:['Painters and electricians','Tell us the job and a local pro contacts you'],pt:['Pintores e eletricistas','Conte o serviço e um profissional da ilha entra em contato'],es:['Pintores y electricistas','Cuéntanos el trabajo y un profesional de la isla te contacta']}],
['/websites/',{en:['Websites and Google listings','For island businesses, plus missed-call replies'],pt:['Sites e perfis no Google','Para negócios da ilha, e resposta a ligações perdidas'],es:['Sitios web y perfiles de Google','Para negocios de la isla, y respuesta a llamadas perdidas']}],
['/paperwork/',{en:['Help with English paperwork','Letters, forms, calls and appointments'],pt:['Ajuda com papelada em inglês','Cartas, formulários, ligações e compromissos'],es:['Ayuda con papeles en inglés','Cartas, formularios, llamadas y citas']}],
['/storm-checks/',{en:['Storm checks for empty houses','We look around the outside and send photos'],pt:['Casa vazia depois do temporal','Olhamos por fora e mandamos fotos'],es:['Casa vacía después de la tormenta','Revisamos por fuera y mandamos fotos']}],
['/rental-registration/',{en:['Oak Bluffs rental registration','Join the list for when it opens'],pt:['Registro de aluguel em Oak Bluffs','Entre na lista para quando abrir'],es:['Registro de alquiler en Oak Bluffs','Únete a la lista para cuando abra']}],
['/tech-help/',{en:['Tech help at home','Wi-Fi, TVs, printers and guest cards'],pt:['Ajuda com tecnologia em casa','Wi-Fi, TVs, impressoras e cartões para hóspedes'],es:['Ayuda con tecnología en casa','Wi-Fi, televisores, impresoras y tarjetas para huéspedes']}],
['/cars/',{en:['Car listing setup','Get your car ready to rent out on Turo'],pt:['Preparação de anúncios de carros','Deixe seu carro pronto para alugar no Turo'],es:['Preparación de anuncios de carros','Deja tu carro listo para alquilar en Turo']}],
['/cleaning/?for=cleaner',{en:['Cleaning work','Sign up to clean rental houses'],pt:['Trabalho de limpeza','Cadastre-se para limpar casas de aluguel'],es:['Trabajo de limpieza','Regístrate para limpiar casas de alquiler']}]
];
const T={en:{start:'Home page',home:'All services',all:'Services',contact:'Contact',text:'Text or WhatsApp'},pt:{start:'Página inicial',home:'Todos os serviços',all:'Serviços',contact:'Contato',text:'Mensagem ou WhatsApp'},es:{start:'Página principal',home:'Todos los servicios',all:'Servicios',contact:'Contacto',text:'Mensaje o WhatsApp'}};
const head=document.querySelector('header.nav'),bar=head&&head.querySelector('.wrap');if(!bar)return;
const el=(t,c,p)=>{const e=document.createElement(t);if(c)e.className=c;if(p)p.append(e);return e};
const link=(h,p)=>{const a=el('a','',p);a.href=h;return a};
const here=h=>!h.includes('?')&&location.pathname.startsWith(h),texts=[];
const say=(e,f)=>texts.push([e,f]);
const btn=el('button','sm-btn',bar);btn.type='button';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','sm-panel');
el('i','',btn).setAttribute('aria-hidden','true');say(el('em','',btn),l=>T[l].home);
const panel=el('nav','sm-panel',head);panel.id='sm-panel';panel.hidden=true;
if(location.pathname!=='/')say(el('b','',link('/',panel)),l=>T[l].start);
S.forEach(([h,t])=>{const a=link(h,panel);if(here(h))a.setAttribute('aria-current','page');say(el('b','',a),l=>t[l][0]);say(el('span','',a),l=>t[l][1])});
const wa=link('https://wa.me/15082122496',panel);say(el('b','',wa),l=>T[l].text);el('span','',wa).textContent='508-212-2496';
const open=o=>{panel.hidden=!o;btn.setAttribute('aria-expanded',o)};
btn.addEventListener('click',()=>open(panel.hidden));
document.addEventListener('click',e=>{if(!panel.hidden&&(!head.contains(e.target)||e.target.closest('.sm-panel a')))open(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){open(false);btn.focus()}});
const paint=()=>{const l=document.documentElement.lang.slice(0,2),k=T[l]?l:'en';texts.forEach(([e,f])=>e.textContent=f(k));panel.setAttribute('aria-label',T[k].all)};
paint();new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
addEventListener('DOMContentLoaded',()=>{
const f=document.querySelector('footer');if(!f)return;
const w=el('div','wrap sm-foot');f.prepend(w);
const a=el('div','',w);say(el('strong','',a),l=>T[l].all);const u=el('ul','',a);
S.forEach(([h,t])=>say(link(h,el('li','',u)),l=>t[l][0]));
const c=el('div','',w);say(el('strong','',c),l=>T[l].contact);const v=el('ul','',c);
link('https://wa.me/15082122496',el('li','',v)).textContent='508-212-2496';
link('mailto:contact@islandwebmv.com',el('li','',v)).textContent='contact@islandwebmv.com';
paint()});
})();
