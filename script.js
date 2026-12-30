{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];

// Menu do celular
const bt=$('.menu'),nav=$('header nav');
const menu=v=>{bt.setAttribute('aria-expanded',v);bt.setAttribute('aria-label',v?'Fechar menu':'Abrir menu');nav.classList.toggle('ab',v)};
bt.onclick=()=>menu(bt.getAttribute('aria-expanded')!=='true');
nav.onclick=e=>{if(e.target.closest('a'))menu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('ab')){menu(false);bt.focus()}});

// Slide: o tempo de cada foto é a animação do batimento (7s no CSS)
const sl=$('.slide'),ss=$$('.s'),bs=$$('.bat button'),pa=$('.pausa');
let at=0,parou=false,dentro=false,foco=false,visivel=true;
const estado=()=>sl.classList.toggle('parado',parou||dentro||foco||!visivel||document.hidden);
const vai=n=>{
  at=(n+ss.length)%ss.length;
  ss.forEach((s,i)=>s.classList.toggle('on',i===at));
  bs.forEach((b,i)=>{b.setAttribute('aria-current',i===at);b.classList.toggle('ja',i<at)});
  for(const k of [at,(at+1)%ss.length]){const im=$('img',ss[k]);if(im.loading==='lazy')im.loading='eager'}
};
bs.forEach((b,i)=>{b.onclick=()=>vai(i);b.addEventListener('animationend',()=>vai(i+1))});
pa.onclick=()=>{parou=!parou;pa.setAttribute('aria-pressed',parou);estado()};
$('.palco').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){dentro=true;estado()}});
$('.palco').addEventListener('pointerleave',()=>{dentro=false;estado()});
sl.addEventListener('focusin',e=>{foco=e.target.matches(':focus-visible');estado()});
sl.addEventListener('focusout',()=>{foco=false;estado()});
sl.addEventListener('keydown',e=>{if(e.key==='ArrowRight')vai(at+1);if(e.key==='ArrowLeft')vai(at-1)});
document.addEventListener('visibilitychange',estado);
new IntersectionObserver(([e])=>{visivel=e.isIntersecting;estado()}).observe(sl);
let x0=null,y0=0;
$('.palco').addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
$('.palco').addEventListener('touchend',e=>{if(x0===null)return;const t=e.changedTouches[0],dx=t.clientX-x0;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(t.clientY-y0))vai(at+(dx<0?1:-1));x0=null});
vai(0);

// Agenda: o que já passou some sozinho (data-fim = último dia em que aparece)
const h=new Date(),hoje=[h.getFullYear(),String(h.getMonth()+1).padStart(2,'0'),String(h.getDate()).padStart(2,'0')].join('-');
$$('[data-fim]').forEach(e=>{if(e.dataset.fim<hoje)e.hidden=true});
if(!$('.datas li:not([hidden])')){$('.datas').hidden=true;$('.fim').hidden=false}

// Trabalhe conosco: monta o e-mail para a pessoa anexar o currículo
$('form').onsubmit=e=>{
  e.preventDefault();
  const v=n=>e.target.elements[n].value.trim();
  location.href='mailto:curriculo@escoladesocorrista.com.br?subject='+encodeURIComponent('Trabalhe conosco: '+v('nome'))+
    '&body='+encodeURIComponent(`Nome: ${v('nome')}\nTelefone: ${v('telefone')}\nE-mail: ${v('email')}\n\n${v('mensagem')}`);
  $('#aviso-form').textContent='Seu aplicativo de e-mail deve abrir com a mensagem pronta. Anexe o currículo e envie. Se não abrir, escreva para curriculo@escoladesocorrista.com.br.';
};
}
