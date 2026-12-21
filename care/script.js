// 메뉴 이름, 한 줄 소개, 주소 순서입니다.
const menus=[
 ['📰','정책 소식','새로 나온 소식 읽기','news'],
 ['⚖️','법령 변화','조문 전후 비교하기','law'],
 ['📋','시행 지침','연도별 기준 살펴보기','guide'],
 ['🏘️','지자체 현황','우리 지역 소식 찾기','local'],
 ['🔎','자립생활 평가','다섯 기준으로 읽기','review'],
 ['✍️','정책 제안','제안과 반영 상태 보기','suggest'],
 ['📚','연구자료','논문과 해외 사례 찾기','study'],
 ['💬','칼럼','생활 속 정책 이야기','column']
];
const main=document.querySelector('main'),input=document.querySelector('input'),size=document.querySelector('#size');
let d;
const safe=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=(url,label='원문 보기 ↗')=>'<a href="'+(/^https:\/\//.test(url)?safe(url):'#home')+'">'+safe(label)+'</a>';
// 직접 그린 집과 새싹
const house=`<svg viewBox="0 0 320 180" role="img" aria-label="새싹이 난 빨간 지붕의 웃는 집">
<circle cx="258" cy="44" r="28" fill="#ffbf52"/><path d="M5 155 Q84 62 176 144 Q265 75 315 154 Q164 191 5 155" fill="#8ac8ac"/>
<g stroke="#593e36" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<path fill="#fffaf0" d="M91 84L160 35 229 84V143Q229 155 216 155H104Q91 155 91 143Z"/>
<path d="M161 39V20Q132 27 133 5Q157 3 161 20Q169 1 189 7Q185 28 161 20" fill="#79bd88"/>
<path d="M79 79L151 30Q160 24 169 30L241 79Q253 92 236 99L160 51 84 99Q65 93 79 79" fill="#ff896c"/>
<path d="M130 103v7m60-7v7m-41 8q11 14 22 0M90 132q-22 2-26-18m165 17q21 3 25-18" fill="none"/>
</g><g fill="#f9aa97"><ellipse cx="122" cy="122" rx="10" ry="6"/><ellipse cx="198" cy="122" rx="10" ry="6"/></g>
<path fill="#fff" d="M42 35l5 13 13 5-13 5-5 13-5-13-13-5 13-5zM278 90l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/></svg>`;
const grid=(items,c='')=>'<div class="grid '+c+'">'+items.join('')+'</div>';
const pill=(s,c='sky')=>'<span class="tag '+c+'">'+safe(s)+'</span>';
const ranks=['확인 필요','보장','부분','미흡'];
function badge(s){const i=Math.max(0,ranks.indexOf(s));return pill(['?','✓','◐','!'][i]+' '+ranks[i],'s'+i)}
const example=p=>p.예시?pill('예시','s2'):'';
const menu=()=>grid(menus.map(([i,t,b,id])=>`<a class="card" href="#${id}"><span aria-hidden="true" class="icon">${i}</span><b>${t}</b>${b}</a>`),'menus');
function section(title,id,body){return `<section><div class="row"><h2>${title}</h2><a href="#${id}" aria-label="${title} 모두 보기">모두 보기 →</a></div>${body}</section>`}
function news(rows){return rows.length?rows.map(([r,date,by,t,b,u])=>`<article>${pill(r,'mint')} ${safe(by)} · ${safe(date)}<h2>${safe(t)}</h2><p>${safe(b)}</p>${link(u)}</article>`).join(''):'<p>등록한 지역 자료가 없습니다. 지역 사업 유무는 해당 지자체에서 확인해 주세요.</p>'}
function review(p){return `<article>${example(p)}<h2>${safe(p.이름)}</h2><p>${safe(p.기관)} · ${safe(p.날짜)}</p>${link(p.원문)}
${d.기준.map((t,i)=>{const [s,b,r]=p.평가[i]||['확인 필요','근거를 확인 중입니다.',''];return `<div class="line"><h3>${i+1}. ${safe(t)} ${badge(s)}</h3><p>${safe(b)}</p>근거 · ${safe(r)}</div>`}).join('')}
<p>평가는 공식 자료를 근거로 하며, 운영자의 연구 관점이 반영되어 있습니다.</p></article>`}
function home(){return `<div class="hero"><div><strong>이담 통합돌봄·자립생활 정책 관찰소</strong><h1>돌봄의 기준</h1><p>정책이 정말 ‘지역에서 살아가는 삶’을 지키는지,<br>기준을 세우고 살펴봅니다.</p><a href="#review">다섯 가지 평가 기준 보기 →</a></div>${house}</div>`+
section('최근 평가한 정책','review',grid(d.정책.slice(0,3).map((p,i)=>`<a class="card" href="#p${i}">${example(p)}${pill(p.주제,['mint','sky','s0'][i])}<b>${safe(p.이름)} ↗</b>${safe(p.기관)}<div class="line">${safe(d.기준[0])} ${badge(p.평가[0][0])}</div></a>`)))+
'<section><h2>주제별로 둘러보기</h2>'+menu()+'</section>'+section('최근 정책 소식','news',news(d.소식.slice(0,5)).replaceAll('h2>','h3>'))}
// 쉬운 말은 마우스와 키보드, 터치 모두 열 수 있습니다.
const help='<details><summary>쉬운 말 풀이</summary><p>통합돌봄은 집에서 지내는 데 필요한 의료와 돌봄을 연결하는 일입니다. 개인별지원계획은 어떤 도움을 언제 받을지 적은 계획입니다. 모니터링은 약속한 지원이 알맞게 이어지는지 살피는 일입니다. 공포는 법령을 공식적으로 알리는 일이고, 시행은 실제로 적용하는 일입니다. 제3자 평가는 지원을 제공한 곳과 독립된 사람이 결과를 살피는 일입니다.</p></details>';
function filter(label,list){return '<label>'+label+' <select>'+['전체',...new Set(list)].map(x=>'<option>'+safe(x)+'</option>').join('')+'</select></label><section id="results" aria-live="polite"></section>'}
function filtered(id,v){return id==='local'?news(d.소식.filter(x=>v==='전체'||x[0]===v)):d.자료.filter(x=>v==='전체'||x.slice(0,2).includes(v)).map(([a,b,t,u])=>'<article>'+pill(a)+pill(b,'mint')+'<h2>'+link(u,t+' ↗')+'</h2></article>').join('')}
function pages(){return {
 news:()=>news(d.소식),
 law:()=>`<h2>통합지원법 시행규칙 제10조 제1항</h2><div class="pair"><article><h3>비교 기준 · 2026년 시행본</h3>최초 계획 수립 후 3개월 이내, 이후 6개월 이내 범위에서 지자체장이 정한 주기로 점검합니다.<br>${link(d.소식.find(x=>x[5].includes('284999'))[5])}</article><article><h3>2027년 개정 후</h3>비교할 확정 조문을 아직 등록하지 않았습니다.</article></div><details><summary>예시 · 변경 부분 표시 방법</summary><div class="pair"><p>변경 전 · 지원 상황을 확인한다.</p><p>변경 후 · 지원 상황과 <mark>원하는 활동의 지속 여부</mark>를 확인한다.</p></div>비교 기능을 보여 주는 가상 문장입니다.</details>`,
 guide:()=>`<p>복지부 이용안내의 운영 주기입니다. 법령의 점검 기한과 기준일이 다릅니다. 2027년 자료는 확인 전입니다.</p><table><caption>연도별 모니터링 기준</caption><thead><tr><th>항목</th><th>2026년 안내</th><th>2027년 지침</th></tr></thead><tbody>${[['최초','통합지원회의 후 1개월 이내 권고'],['정기','최초 점검 후 3개월 시점'],['점검 내용','이용 현황, 만족도, 상태 변화 등'],['활동과 관계','안내에 별도 질문 미명시']].map(([a,b])=>'<tr><th scope="row">'+a+'</th><td>'+b+'</td><td>확인 필요</td></tr>').join('')}</tbody></table>${link(d.안내,'보건복지부 이용안내 ↗')}`,
 local:()=>filter('지역','전국 서울 부산 대구 인천 광주 대전 울산 세종 경기 강원 충북 충남 전북 전남 경북 경남 제주'.split(' ')),
 review:()=>'<p>표시된 조항이나 발표문만 평가합니다. 다른 제도나 실제 서비스 전체에 대한 판정은 아닙니다.</p>'+ranks.map(badge).join('')+'<p>보장은 명시된 경우, 부분은 일부만 담은 경우, 미흡은 핵심 항목이 빠진 경우입니다. 근거가 부족하면 확인 필요로 남깁니다.</p>'+d.정책.map(review).join(''),
 suggest:()=>'<p>상태 구분 · 제출 / 검토 중 / 반영 / 미반영</p>'+d.제안.map(p=>'<article>'+example(p)+pill(p.상태)+'<h2>'+safe(p.제목)+'</h2>'+(p.예시?'상태 표시 예시입니다. 실제 접수 기록은 아닙니다.':'')+'</article>').join(''),
 study:()=>filter('주제와 유형',d.자료.flatMap(x=>x.slice(0,2))),
 column:()=>'<article><h2>약속은 저녁 일곱 시에 시작된다</h2><p>친구와 저녁을 먹기로 했다. 활동지원은 여섯 시에 끝난다. 그날 예정된 지원을 모두 받았다고 기록하면, 일곱 시에 만나기로 한 친구는 어디에 기록될까.</p><p>다음 점검에서는 이렇게 물어보면 좋겠다. “지난번에 만나고 싶다고 하신 친구와 저녁은 드셨어요?” 약속이 미뤄졌다면 이유도 듣고 싶다. 친구에게 사정이 생긴 날과 지원이 한 시간 모자란 날에 필요한 대답은 다르다.</p><p>관찰소 칼럼 · 가상의 상황을 바탕으로 쓴 글</p></article>'
}}

// 주소의 # 뒤를 읽어 화면을 바꿉니다. 뒤로 가기도 그대로 쓸 수 있습니다.
function render(first=false){
 const id=location.hash.slice(1)||'home';
 if(id==='main')return;
 const page=pages(),item=menus.find(x=>x[3]===id);
 let title=item?.[1]||'',body='';
 if(item)body=page[id]();
 else if(id==='menu'){title='전체 메뉴';body=menu()}
 else if(/^p[0-9]+$/.test(id)&&d.정책[id.slice(1)]){title='자립생활 평가';body=review(d.정책[id.slice(1)])+'<a href="#review">모든 평가 보기</a>'}
 else if(id.startsWith('find=')){
 let q;try{q=decodeURIComponent(id.slice(5))}catch{q=''}
 input.value=q;title='검색 결과';
 const results=menus.filter(x=>{let el=document.createElement('div');el.innerHTML=page[x[3]]()+(['study','local'].includes(x[3])?filtered(x[3],'전체'):'');return (x[1]+x[2]+el.textContent).toLowerCase().includes(q.toLowerCase())});
 body='<p>“'+safe(q)+'” 관련 메뉴 '+results.length+'개</p>'+grid(results.map(x=>'<a class="card" href="#'+x[3]+'">'+x[1]+' →</a>'))+(results.length?'':'<p>다른 단어로 검색해 보세요.</p>')
 }else body=home();
 document.title=(title?title+' · ':'')+'돌봄의 기준';
 main.innerHTML=title?'<h1>'+title+'</h1>'+help+body:body+help;
 const pick=main.querySelector('select');
 if(pick){pick.onchange=()=>document.querySelector('#results').innerHTML=filtered(id,pick.value);pick.onchange()}
 if(!first){main.focus();window.scrollTo(0,0)}
}
document.querySelector('a[href="#main"]').onclick=e=>{e.preventDefault();main.focus();main.scrollIntoView()};
document.querySelector('form').onsubmit=e=>{e.preventDefault();let dest='#find='+encodeURIComponent(input.value.trim());if(location.hash===dest)render();else location.hash=dest};
function enlarge(on){document.documentElement.classList.toggle('big',on);size.setAttribute('aria-pressed',String(on));size.textContent=on?'가− 기본 크기':'가＋ 글자 크게'}
try{enlarge(localStorage.careBig==='1')}catch{}
size.onclick=()=>{enlarge(!document.documentElement.classList.contains('big'));try{localStorage.careBig=size.getAttribute('aria-pressed')==='true'?'1':'0'}catch{}};
// 새 평가를 넣을 때는 data/policies.json의 정책 목록만 수정하세요.
fetch('data/policies.json').then(r=>r.json()).then(data=>{
 d=data;window.onhashchange=()=>render();if(location.hash==='#main')location.hash='home';else render(true)
}).catch(()=>{main.innerHTML='<h1>자료를 열지 못했어요</h1><p>GitHub Pages 주소로 접속하거나 잠시 후 다시 시도해 주세요.</p>'});
