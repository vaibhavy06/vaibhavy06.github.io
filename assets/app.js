const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const today=$('#today');if(today)today.textContent=new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
if(localStorage.theme==='dark')document.body.classList.add('dark');
$('#themeBtn')?.addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.theme=document.body.classList.contains('dark')?'dark':'light'});
$('#burger')?.addEventListener('click',()=>$('#navlinks').classList.toggle('open'));
$('#topBtn')?.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});$$('.reveal').forEach(el=>io.observe(el));
// TOC
const prose=$('#prose'),toc=$('#toc');
if(prose&&toc){prose.querySelectorAll('h2').forEach((h,i)=>{h.id='sec-'+i;const a=document.createElement('a');a.href='#sec-'+i;a.textContent=h.textContent;toc.appendChild(a)});
const links=$$('#toc a');addEventListener('scroll',()=>{let cur=0;prose.querySelectorAll('h2').forEach((h,i)=>{if(h.getBoundingClientRect().top<160)cur=i});links.forEach((a,i)=>a.classList.toggle('active',i===cur))},{passive:true})}
// share
$('#shareBtn')?.addEventListener('click',async e=>{try{await navigator.share({title:document.title,url:location.href})}catch{await navigator.clipboard.writeText(location.href);e.target.textContent='Link copied'}});
// search
const base=location.pathname.includes('/posts/')?'':'posts/';
const ARTICLES=[ ['The Language of Interfaces: A Field Guide to 30 UI Design Styles','design ui styles glassmorphism neumorphism bento brutalism liquid glass prompt field guide',base+'language-of-interfaces-ui-design-styles.html'],
['Three Nature Papers in Eight Days — Bottlenecks, Loopholes, and Gaps I Can Fill','neuromorphic research loihi memristor cognitive map rag nature gaps',base+'neuromorphic-three-nature-papers-gap-analysis.html'],
['The Cloud Rabbit, Reverse-Engineered: What the R1 Really Was','systems engineering research rabbit r1 lam playwright security cloud',base+'cloud-rabbit-reverse-engineered.html'],
['Can Self-Organizing Nanowire Networks Develop Emergent Intelligence?','neuromorphic research nanowire reservoir',base+'nanowire-networks-emergent-intelligence.html'],
['Building PRALAY: Production Lessons That Hurt','systems engineering disaster fastapi react',base+'building-pralay-production-lessons.html'],
['Advanced RAG Studio: Hybrid Search','artificial intelligence rag llm bm25',base+'advanced-rag-studio-hybrid-search.html'],
['My Duplicate PR, and What Open Source Taught Me','essays open source gsoc submitty django',base+'open-source-duplicate-pr-lesson.html']];
const ov=$('#searchOverlay'),inp=$('#searchInput'),res=$('#searchResults');
function render(q=''){const hits=ARTICLES.filter(a=>(a[0]+a[1]).toLowerCase().includes(q.toLowerCase()));
res.innerHTML=hits.length?hits.map(a=>`<a href="${a[2]}">${a[0]}</a>`).join(''):'<p class="hint">No stories match. Try another word.</p>'}
function openSearch(){ov.hidden=false;render();setTimeout(()=>inp.focus(),30)}
$('#searchBtn')?.addEventListener('click',openSearch);
$('#searchClose')?.addEventListener('click',()=>ov.hidden=true);
ov?.addEventListener('click',e=>{if(e.target===ov)ov.hidden=true});
inp?.addEventListener('input',()=>render(inp.value));
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}if(e.key==='Escape')ov.hidden=true});
