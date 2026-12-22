{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const ils2=n=>'₪'+(Math.round((n||0)*100)/100).toLocaleString('he-IL',{maximumFractionDigits:2});
const fdate=s=>{if(!s)return'';const[y,m,d]=String(s).split('-');return esc(d+'/'+m+'/'+y)};
const b64u=u8=>{let s='';u8.forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const ub64u=t=>{t=t.replace(/-/g,'+').replace(/_/g,'/');while(t.length%4)t+='=';return Uint8Array.from(atob(t),c=>c.charCodeAt(0))};
async function pack(o){const s=new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream('deflate-raw'));return b64u(new Uint8Array(await new Response(s).arrayBuffer()))}
async function unpack(t){const s=new Blob([ub64u(t)]).stream().pipeThrough(new DecompressionStream('deflate-raw'));return JSON.parse(await new Response(s).text())}
const waPhone=p=>{let d=String(p||'').replace(/\D/g,'');if(d.startsWith('0'))d='972'+d.slice(1);return d};
const toast=t=>{const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2200)};
const DEF={terms:'מחירים ותוקף\nהמחירים בש"ח וכוללים חומר ועבודה, אלא אם צוין אחרת. ההצעה בתוקף ל-30 יום.\nחומרים או עבודות שאינם מפורטים בהצעה, וכן שינויים ותוספות לבקשת הלקוח, יתומחרו בנפרד ובאישור מראש.\n\nתנאי תשלום\n30% מקדמה בחתימה על ההצעה, 40% באמצע העבודה, 30% בסיום ובמסירה.\nבעלות על חומרים שסופקו עוברת ללקוח רק לאחר תשלום מלא.\n\nאחריות\nאחריות לעבודה לשנה ממועד המסירה; לאיטום ולמבנים (פרגולות, מסגרות, בנייה קלה) שנתיים. על מוצרים וחומרים חלה אחריות היצרן.\nהאחריות מתבטלת לגבי כל חלק שבו בוצע שינוי, תיקון, פירוק או תוספת על ידי הלקוח או גורם אחר, ובכלל זה:\n- שינוי או חיבור למערכות מים, ביוב או חשמל שהותקנו.\n- קידוח, חיתוך או חדירה לקירות, לתקרות, לגגות או לאיטום, לרבות התקנת מזגן, דוד, אנטנה או פאנל סולארי.\n- הוספת משקל או עומס על מבנה, פרגולה או תקרת גבס מעבר למה שתוכנן.\n- נזק משימוש לא סביר, מחוסר תחזוקה, מרטיבות שמקורה אינו בעבודה שבוצעה, או מכוח עליון.\nהאחריות אינה חלה על ליקויים קיימים במבנה שלא נכללו בעבודה.\nעבודות חשמל יבוצעו בידי חשמלאי מוסמך.',b:{n:'א.ש. פרויקטים וגמרים',o:'צוריאל',p:'053-7345903'}};
let D=null,strokes=[];
function payBlock(y){const r=[];
 if(y.bit)r.push(`<div class="payrow"><div><b>ביט / פייבוקס</b><br><span class="note">למספר ${esc(y.bit)}</span></div><button class="btn sm ghost" data-copy="${esc(y.bit)}">העתקת מספר</button></div>`);
 if(y.paybox&&/^https:\/\//.test(y.paybox))r.push(`<div class="payrow"><div><b>תשלום בפייבוקס</b></div><a class="btn sm y" href="${esc(y.paybox)}" target="_blank" rel="noopener">לתשלום</a></div>`);
 if(y.bank)r.push(`<div class="payrow"><div><b>העברה בנקאית</b><br><span class="note">${esc(y.bank)}</span></div><button class="btn sm ghost" data-copy="${esc(y.bank)}">העתקה</button></div>`);
 if(y.cash)r.push(`<div class="payrow"><div><b>מזומן</b><br><span class="note">בתיאום</span></div><span></span></div>`);
 return r.length?`<div class="card2"><h2 style="margin-top:0">אמצעי תשלום</h2>${r.join('')}</div>`:''}
function render(){const d=D,b=d.b;
 $('#app').innerHTML=`<div class="doc" style="margin-top:16px"><div class="dh"><div class="bn"><img src="brand/header_wordmark_web.jpg" alt="${esc(b.n)}" class="dlogo"></div><div class="dct">${esc(b.o)} ${esc(b.p)}<br>${esc(b.e)}${b.x?`<br>${d.ex?'עוסק פטור':'ע.מ.'} ${esc(b.x)}`:''}</div></div>
 <div class="db"><h3>הצעת מחיר מס' ${esc(d.n)}</h3><div class="meta2"><div><b>לכבוד:</b> ${esc(d.c.n)}</div><div><b>תאריך:</b> ${fdate(d.d)}</div><div><b>כתובת:</b> ${esc(d.c.a)}</div>${d.t?`<div><b>הנדון:</b> ${esc(d.t)}</div>`:''}</div>
 <div style="overflow-x:auto"><table><thead><tr><th style="width:2em">#</th><th>תיאור העבודה</th><th class="n">כמות</th></tr></thead><tbody>${d.it.map((i,n)=>`<tr><td>${n+1}</td><td>${esc(i[0])}</td><td class="n">${esc(i[1])} ${esc(i[2])}</td></tr>`).join('')}</tbody></table></div>
 <div class="sum"><div class="g"><span>סה"כ לתשלום${d.ex?'':' (כולל מע"מ)'}</span><span>${ils2(d.tot)}</span></div></div>
 ${d.no?`<div class="terms"><b>הערות:</b>\n${esc(d.no)}</div>`:''}<div class="terms"><b>תנאים:</b>\n${esc(d.tm)}</div></div></div>
 <div class="card2" id="signcard"><h2 style="margin-top:0">אישור וחתימה</h2>
 <label class="f">שם מלא<input id="nm" value="${esc(d.c.n)}" autocomplete="name"></label>
 <p class="note" style="margin:0 0 6px">חתום/י באצבע בתוך המסגרת:</p><canvas class="sig" id="sg"></canvas><button class="x" id="clr" style="margin-top:6px">ניקוי החתימה</button>
 <label class="ck" style="font-size:15px;margin-top:12px"><input type="checkbox" id="agree"> קראתי את ההצעה והתנאים, ואני מאשר/ת אותם על סך ${ils2(d.tot)}</label>
 <button class="btn y" id="ok" style="width:100%;min-height:54px;font-size:18px;margin-top:10px">אישור ושליחה ל${esc(b.o||'בעל העסק')}</button>
 <p class="note" style="margin-top:8px">בלחיצה ייפתח וואטסאפ עם הודעת אישור. צריך רק ללחוץ "שליחה".</p></div>
 ${payBlock(d.y||{})}`;
 setupSig();$('#ok').onclick=approve}
function setupSig(){const cv=$('#sg'),r=cv.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1);cv.width=r.width*k;cv.height=r.height*k;const x=cv.getContext('2d');x.scale(k,k);x.lineWidth=2.6;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#121212';
 let cur=null;const pt=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};const W=r.width,H=r.height;
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);const[a,b]=pt(e);x.beginPath();x.moveTo(a,b);cur=[Math.round(a/W*600),Math.round(b/H*200)];strokes.push(cur)};
 cv.onpointermove=e=>{if(!cur)return;const[a,b]=pt(e);x.lineTo(a,b);x.stroke();const nx=Math.round(a/W*600),ny=Math.round(b/H*200);const L=cur.length;if(Math.abs(nx-cur[L-2])+Math.abs(ny-cur[L-1])>=3)cur.push(nx,ny)};
 cv.onpointerup=cv.onpointercancel=()=>{cur=null};$('#clr').onclick=()=>{x.clearRect(0,0,cv.width,cv.height);strokes=[]}}
async function approve(){const nm=$('#nm').value.trim();if(!nm){toast('נא למלא שם');return}if(!strokes.length){toast('נא לחתום בתוך המסגרת');return}if(!$('#agree').checked){toast('נא לסמן שקראת ואישרת');return}
 const now=new Date(),at=String(now.getDate()).padStart(2,'0')+'/'+String(now.getMonth()+1).padStart(2,'0')+'/'+now.getFullYear()+' '+String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
 const link=location.origin+location.pathname.replace(/[^/]*$/,'')+'approve.html#a='+await pack({i:D.i,n:D.n,tot:D.tot,nm,at,s:strokes});
 const txt=`שלום ${D.b.o||''},\nאני ${nm}, מאשר/ת את הצעת המחיר מס' ${D.n}${D.t?' עבור '+D.t:''} על סך ${ils2(D.tot)}.\nחתמתי בתאריך ${at}.\n\nקישור האישור עם החתימה (לבעל העסק):\n${link}`;
 $('#signcard').innerHTML=`<div class="done"><div style="font-size:44px">✅</div><div class="big">תודה, ${esc(nm)}!</div><p>נפתח עכשיו וואטסאפ עם הודעת האישור. <b>לחץ/י "שליחה"</b> כדי שההצעה תגיע חתומה.</p><a class="btn y" style="width:100%" href="https://wa.me/${waPhone(D.b.p)}?text=${encodeURIComponent(txt)}">פתיחת וואטסאפ שוב</a></div>`;
 location.href=`https://wa.me/${waPhone(D.b.p)}?text=${encodeURIComponent(txt)}`}
document.addEventListener('click',async e=>{const t=e.target.closest('[data-copy]');if(!t)return;try{await navigator.clipboard.writeText(t.dataset.copy);toast('הועתק')}catch(x){toast(t.dataset.copy)}});
(async()=>{const m=location.hash.match(/#d=([^&]+)/);if(!m){$('#app').innerHTML='<p class="note" style="margin-top:20px">הקישור לא שלם. בקש/י מבעל העסק לשלוח אותו שוב.</p>';return}
 try{D=await unpack(m[1]);D.b=Object.assign({},DEF.b,D.b||{});if(!D.tm)D.tm=DEF.terms;if(Array.isArray(D.c))D.c={n:D.c[0],a:D.c[1]};D.y=D.y||{};if(D.y.bit===1)D.y.bit=D.b.p;if(D.y.cash===1)D.y.cash=true;document.title='הצעת מחיר '+D.n+' · '+D.b.n;render()}catch(e){$('#app').innerHTML='<p class="note" style="margin-top:20px">לא הצלחנו לפתוח את ההצעה. בקש/י מבעל העסק לשלוח את הקישור שוב.</p>'}})();
}
