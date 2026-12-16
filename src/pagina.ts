// Página: grafite com ciano, cartão de perfil herói, medidor de completude.
export function pagina(): string {
  return `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 211 · Perfil Profissional</title>
<style>
:root{--fundo:#11151c;--vidro:rgba(34,211,238,.07);--borda:rgba(34,211,238,.3);
--ciano:#22d3ee;--texto:#e8f6f9;--suave:#93a7b8}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(880px 480px at 88% -10%,#083344,transparent),var(--fundo);
color:var(--texto);font-family:system-ui,sans-serif;padding:28px}
.wrap{max-width:1080px;margin:auto}
.rotulo{color:var(--suave);text-transform:uppercase;letter-spacing:.14em;font-size:12px}
h1{font-size:38px;margin:4px 0}.sub{color:var(--suave)}
.heroi{margin-top:22px;border:1px solid var(--borda);border-radius:28px;overflow:hidden;background:var(--vidro);backdrop-filter:blur(10px)}
.capa{height:120px;background:linear-gradient(115deg,#0e2a33,#155e75 55%,#22d3ee)}
.corpo{padding:0 28px 26px;display:grid;grid-template-columns:1fr 300px;gap:24px}
@media(max-width:820px){.corpo{grid-template-columns:1fr}}
.avatar{width:118px;height:118px;border-radius:50%;background:#0e2a33;border:4px solid var(--ciano);
display:grid;place-items:center;font-size:42px;font-weight:800;color:var(--ciano);margin-top:-59px}
.nome{font-size:32px;font-weight:800;margin:12px 0 2px}
.titulo{font-size:18px;color:#c8e6ee}.local{color:var(--suave);margin-top:4px}
.pilulas{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}
.pilula{border:1px solid var(--borda);border-radius:999px;padding:6px 14px;color:#c8e6ee;background:rgba(34,211,238,.1);font-size:14px}
.medidor{text-align:center;padding-top:18px}
.nota{font-size:76px;font-weight:800;color:var(--ciano);line-height:1}
.trilho{height:16px;border-radius:8px;background:#1e293b;overflow:hidden;margin:14px 0 6px}
.trilho i{display:block;height:100%;background:linear-gradient(90deg,#0e7490,var(--ciano));transition:width .6s}
.grade{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:18px}
@media(max-width:820px){.grade{grid-template-columns:1fr}}
.cartao{background:var(--vidro);border:1px solid var(--borda);border-radius:24px;padding:22px}
.secao{display:grid;grid-template-columns:120px 1fr 52px;gap:12px;align-items:center;margin:12px 0}
.secao .trilho{margin:0;height:12px}
.abas{display:flex;gap:8px;margin:12px 0}
.aba{border:1px solid var(--borda);background:transparent;color:var(--suave);border-radius:999px;padding:7px 16px;cursor:pointer}
.aba.ativa{background:var(--ciano);color:#06222b;font-weight:700}
.bio{font-size:17px;line-height:1.6;background:rgba(14,42,51,.6);border-radius:16px;padding:16px}
textarea{width:100%;min-height:140px;background:#0b1017;color:var(--texto);border:1px solid var(--borda);
border-radius:14px;padding:12px;font-family:monospace}
button.acao{background:linear-gradient(120deg,#0e7490,var(--ciano));border:0;border-radius:999px;
padding:11px 22px;font-weight:700;cursor:pointer;color:#06222b}
li{color:var(--suave);line-height:1.55}
</style></head><body><div class="wrap">
<div class="rotulo">ARA 211 · local e privado · 127.0.0.1:2110</div>
<h1>Perfil Profissional</h1>
<div class="sub">Bio, foto e posicionamento em redes de trabalho — analisados nesta máquina, sem login em rede nenhuma.</div>
<section class="heroi"><div class="capa"></div><div class="corpo">
<div><div class="avatar" id="avatar">?</div>
<div class="nome" id="nome">–</div><div class="titulo" id="titulo"></div>
<div class="local" id="local"></div><div class="pilulas" id="habilidades"></div></div>
<div class="medidor"><div class="rotulo">Completude do perfil</div><div class="nota" id="nota">–</div>
<div class="trilho"><i id="trilho" style="width:0%"></i></div>
<div class="sub" id="cobertura"></div></div>
</div></section>
<div class="grade">
<section class="cartao"><div class="rotulo">Seções do perfil</div><div id="secoes"></div>
<h3>Alertas</h3><ul id="alertas"></ul></section>
<section class="cartao"><div class="rotulo">Bio gerada dos seus dados</div>
<div class="abas"><button class="aba ativa" data-bio="curta">Curta</button>
<button class="aba" data-bio="media">Média</button></div>
<p class="bio" id="bio"></p><h3>Próximos passos</h3><ol id="sugestoes"></ol></section>
</div>
<section class="cartao" style="margin-top:18px"><div class="rotulo">Analisar o seu perfil (JSON, fica nesta máquina)</div>
<textarea id="entrada"></textarea><p><button class="acao" id="analisar">Analisar perfil</button>
<span class="sub" id="erro"></span></p></section>
</div>
<script>
const $=id=>document.getElementById(id);
let atual=null;
function mostrar(a){
  atual=a;
  $('avatar').textContent=a.iniciais; $('nome').textContent=a.nome||'(sem nome)';
  $('titulo').textContent=a.titulo; $('local').textContent=a.localizacao;
  $('habilidades').innerHTML=a.habilidades.map(h=>'<span class="pilula">'+h+'</span>').join('');
  $('nota').textContent=a.nota; $('trilho').style.width=a.nota+'%';
  $('cobertura').textContent='palavras-chave: '+a.cobertura_palavras+'% presentes'
    +(a.palavras_faltando.length?' · faltam: '+a.palavras_faltando.join(', '):'');
  $('secoes').innerHTML=a.secoes.map(s=>'<div class="secao"><span>'+s.nome+'</span>'+
    '<div class="trilho"><i style="width:'+Math.round(s.pontos/s.maximo*100)+'%"></i></div>'+
    '<span>'+s.pontos+'/'+s.maximo+'</span></div>').join('');
  $('bio').textContent=a.bio_curta;
  document.querySelectorAll('.aba').forEach(b=>b.classList.toggle('ativa',b.dataset.bio==='curta'));
  $('alertas').innerHTML=a.alertas.length?a.alertas.map(x=>'<li>'+x+'</li>').join(''):'<li>nenhum — perfil redondo</li>';
  $('sugestoes').innerHTML=a.sugestoes.map(s=>'<li>'+s+'</li>').join('');
}
document.querySelectorAll('.aba').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.aba').forEach(x=>x.classList.remove('ativa'));b.classList.add('ativa');
  if(atual)$('bio').textContent=b.dataset.bio==='curta'?atual.bio_curta:atual.bio_media;});
fetch('/api/demo').then(r=>r.json()).then(a=>{mostrar(a);
  $('entrada').value=JSON.stringify({nome:a.nome,titulo:a.titulo,resumo:'',localizacao:a.localizacao,habilidades:a.habilidades},null,2);});
$('analisar').onclick=async()=>{
  const r=await fetch('/api/analisar',{method:'POST',headers:{'Content-Type':'application/json'},body:$('entrada').value});
  const a=await r.json();
  if(!r.ok){$('erro').textContent=a.erro||'entrada inválida';return;}
  $('erro').textContent='';mostrar(a);};
</script></body></html>`;
}
