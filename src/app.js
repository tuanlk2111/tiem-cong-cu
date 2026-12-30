/* Tiệm Công Cụ / TiemTool: tool definitions, page templates and browser behaviour.
   The same file runs in the browser and in scripts/build.js (Node), once per language.
   Language comes from <html lang> in the browser, or global.TCC_LANG in Node. */
{
const LANG=typeof document!=='undefined'?(document.documentElement.lang||'vi'):(globalThis.TCC_LANG||'vi');
const EN=LANG==='en';
const L=(vi,en)=>EN?en:vi;
const P=EN?'/en':'';
const V='/assets/vendor/';
const BRAND=L('Tiệm Công Cụ','TiemTool');
const EMAIL='tiemtool2026@gmail.com';
const NUM=L('vi-VN','en-US');

const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),1800)};
const copy=async s=>{try{await navigator.clipboard.writeText(s);toast(L('Đã sao chép','Copied'))}catch(e){toast(L('Không sao chép được, hãy chọn và sao chép thủ công','Could not copy, please select and copy manually'))}};
const store={get(k,d){try{return JSON.parse(localStorage.getItem('tcc_'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('tcc_'+k,JSON.stringify(v))}catch(e){}}};
const noAccent=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D');
const dl=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000)};
const baseName=f=>f.name.replace(/\.[^.]+$/,'');
const LIBS={};
const load=src=>LIBS[src]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete LIBS[src];no(new Error(L('Không tải được thư viện','Could not load library')))};document.head.append(s)});

const ICON={
web:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
txt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h10"/></svg>',
dev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg>',
calc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/></svg>',
ai:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
pdf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h7M9 17h5"/></svg>'};
const CATS=[
{id:'pdf',slug:L('pdf','pdf'),name:L('Công cụ PDF','PDF tools'),k:'#ff5a5f',desc:L('Chuyển PDF sang Word, Excel và ngược lại','Convert PDF to Word, Excel and back')},
{id:'web',slug:L('web-seo','web-seo'),name:'Web & SEO',k:'#3d5afe',desc:L('Kiểm tra thẻ meta, xem trước chia sẻ, mật độ từ khóa','Check meta tags, preview shares, keyword density')},
{id:'txt',slug:L('van-ban','text'),name:L('Văn bản','Text'),k:'#2ec4b6',desc:L('Đếm từ, đổi kiểu chữ, đọc thành tiếng','Count words, change case, read aloud')},
{id:'dev',slug:L('lap-trinh','developer'),name:L('Lập trình & bảo mật','Developer & security'),k:'#ffd23f',desc:L('Mã băm, mật khẩu, Base64, JSON','Hashes, passwords, Base64, JSON')},
{id:'calc',slug:L('tinh-toan','calculators'),name:L('Tính toán & tiện ích','Calculators & utilities'),k:'#c6f432',desc:L('Mã QR, kí tự đặc biệt, tỉ lệ, phần trăm','QR codes, special characters, proportions, percentages')},
{id:'ai',slug:L('cong-cu-ai','ai-tools'),name:L('Công cụ AI','AI tools'),nav:'AI',k:'#8b5cf6',desc:L('Xóa nền ảnh, làm nét ảnh, giọng nói thành chữ, tìm skill cho AI','Remove backgrounds, upscale images, transcribe speech, find AI skills')}];

/* ---------- tools ---------- */
const T=[];
// id = Vietnamese slug (also the stable key), en = English slug
const tool=(id,en,cat,name,desc,kw,html,bind,steps)=>T.push({id,en,cat,name,desc,kw,html,bind,steps});
const url=t=>EN?`/en/${t.en}/`:`/${t.id}/`;
const words=s=>s.match(/[\p{L}\p{N}][\p{L}\p{N}'’\-]*/gu)||[];
const drop=(id,accept,hint)=>`<label class="drop" id="${id}-z"><input type="file" id="${id}" accept="${accept}"><b>${L('Chọn tệp','Choose a file')}</b><span>${L('hoặc kéo thả vào đây','or drop it here')} | ${hint}</span><em id="${id}-n"></em></label>`;
const bindDrop=(el,id,cb)=>{const i=el.querySelector('#'+id),z=el.querySelector('#'+id+'-z'),n=el.querySelector('#'+id+'-n');const go=f=>{if(!f)return;n.textContent=f.name+' | '+(f.size/1024).toLocaleString(NUM,{maximumFractionDigits:0})+' KB';cb(f)};i.onchange=()=>go(i.files[0]);z.ondragover=e=>{e.preventDefault();z.classList.add('over')};z.ondragleave=()=>z.classList.remove('over');z.ondrop=e=>{e.preventDefault();z.classList.remove('over');go(e.dataTransfer.files[0])}};
const status=(el,m,bad)=>{const s=el.querySelector('#st');s.textContent=m;s.style.color=bad?'var(--bad)':''};

/* ----- PDF helpers ----- */
async function pdfPages(file,progress,fonts){
 await load(V+'pdf.min.js');pdfjsLib.GlobalWorkerOptions.workerSrc=V+'pdf.worker.min.js';
 let doc;try{doc=await pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise}catch(e){throw new Error(e.name=='PasswordException'?L('PDF có mật khẩu, hãy mở khóa trước.','This PDF is password protected. Unlock it first.'):L('Không đọc được tệp PDF này.','Could not read this PDF.'))}
 const pages=[];pages.sizes=[];
 for(let i=1;i<=doc.numPages;i++){const pg=await doc.getPage(i),vp=pg.getViewport({scale:1}),tc=await pg.getTextContent();pages.sizes.push([vp.width,vp.height]);
  if(fonts){try{await pg.getOperatorList()}catch(e){}}
  const fi=n=>{if(!fonts)return{};try{const f=pg.commonObjs.get(n),nm=(f&&f.name)||'';return{b:!!(f&&(f.bold||f.black))||/bold|black|heavy|semibold|demi/i.test(nm),i:!!(f&&f.italic)||/italic|oblique/i.test(nm)}}catch(e){return{}}};
  pages.push(tc.items.filter(it=>typeof it.str=='string'&&it.str.trim()).map(it=>({s:it.str,x:it.transform[4],y:it.transform[5],w:it.width,h:Math.abs(it.transform[3])||it.height||10,...fi(it.fontName)})));progress&&progress(i,doc.numPages)}
 [pages.w,pages.h]=pages.sizes[0]||[595,842];
 return pages;
}
function pdfRows(items){
 const rows=[];
 [...items].sort((a,b)=>b.y-a.y||a.x-b.x).forEach(it=>{const r=rows.find(r=>Math.abs(r.y-it.y)<=Math.max(2,it.h*0.45));if(r)r.items.push(it);else rows.push({y:it.y,h:it.h,items:[it]})});
 rows.forEach(r=>r.items.sort((a,b)=>a.x-b.x));return rows.sort((a,b)=>b.y-a.y);
}
function rowText(r){let s='',end=null;for(const it of r.items){if(end!==null){const gap=it.x-end;if(gap>it.h*0.15&&!/\s$/.test(s)&&!/^\s/.test(it.s))s+=' '}s+=it.s;end=it.x+it.w}return s.trim()}
function rowCells(r){const c=[];for(const it of r.items){const last=c[c.length-1];if(last&&it.x-last.end<it.h*0.8){last.s+=(it.x-last.end>it.h*0.15?' ':'')+it.s;last.end=it.x+it.w}else c.push({x:it.x,s:it.s,end:it.x+it.w})}return c.map(x=>({x:x.x,s:x.s.trim()}))}
function toNumber(s){const t=s.replace(/\s/g,'');if(!/^[-+]?[\d.,]+%?$/.test(t)||!/\d/.test(t)||t.endsWith('%'))return s;let n=t;const d=t.lastIndexOf('.'),c=t.lastIndexOf(',');if(d>-1&&c>-1)n=d>c?t.replace(/,/g,''):t.replace(/\./g,'').replace(',','.');else if(/^[-+]?\d{1,3}([.,]\d{3})+$/.test(t))n=t.replace(/[.,]/g,'');else n=t.replace(',','.');const v=Number(n);return isFinite(v)&&String(v).length<16?v:s}
function pdfTable(items,nums){
 const rows=pdfRows(items).map(rowCells);
 const xs=rows.flat().map(c=>c.x).sort((a,b)=>a-b),cols=[];
 xs.forEach(x=>{if(!cols.length||x-cols[cols.length-1].last>8)cols.push({x,last:x});else cols[cols.length-1].last=x});
 return rows.map(cells=>{const out=Array(cols.length).fill('');cells.forEach(c=>{let k=0;cols.forEach((col,i)=>{if(col.x<=c.x+4)k=i});out[k]=out[k]?out[k]+' '+c.s:c.s});return out.map(v=>nums?toNumber(v):v)});
}
let FONT=null;
async function pdfDoc(opts){
 await load(V+'jspdf.umd.min.js');
 if(!FONT){const b64=async f=>{const b=new Uint8Array(await(await fetch(V+f)).arrayBuffer());let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return btoa(s)};FONT=await Promise.all(['Regular','Bold','Italic','BoldItalic'].map(n=>b64(`BeVietnamPro-${n}.ttf`)))}
 const doc=new jspdf.jsPDF({unit:'pt',...opts});
 ['normal','bold','italic','bolditalic'].forEach((st,k)=>{doc.addFileToVFS(`bvp-${st}.ttf`,FONT[k]);doc.addFont(`bvp-${st}.ttf`,'bvp',st)});doc.setFont('bvp','normal');
 return doc;
}
const pageNums=doc=>{const n=doc.getNumberOfPages(),W=doc.internal.pageSize.getWidth(),H=doc.internal.pageSize.getHeight();doc.setFont('bvp','normal');doc.setFontSize(9);doc.setTextColor(120);for(let i=1;i<=n;i++){doc.setPage(i);doc.text(`${i} / ${n}`,W/2,H-20,{align:'center'})}doc.setTextColor(0)};
const preview=(el,doc,name)=>{const blob=doc.output('blob'),u=URL.createObjectURL(blob);el.querySelector('#pv').innerHTML=`<iframe title="${L('Xem trước PDF','PDF preview')}" src="${u}"></iframe>`;el.querySelector('#dl').disabled=false;el.querySelector('#dl').onclick=()=>dl(blob,name)};
const tableHTML=(rows,max=50)=>`<div class="scroll tbl"><table>${rows.slice(0,max).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>${rows.length>max?`<p class="note">${L(`Đang hiện ${max} trên ${rows.length} dòng.`,`Showing ${max} of ${rows.length} rows.`)}</p>`:''}`;

/* PDF lines -> Word paragraphs with runs */
function pdfParagraphs(pages){
 const out=[];
 pages.forEach((items,pi)=>{
  const W=pages.sizes[pi][0];let para=null,prev=null;
  const flush=()=>{if(para&&para.runs.length)out.push(para);para=null};
  pdfRows(items).forEach(r=>{
   const first=r.items[0],last=r.items[r.items.length-1],left=first.x,right=last.x+last.w,h=Math.max(...r.items.map(i=>i.h));
   const center=Math.abs((left+right)/2-W/2)<W*0.04&&(right-left)<W*0.7&&left>W*0.15;
   const split=!para||!prev||prev.y-r.y>Math.max(h,prev.h)*1.75||Math.abs(h-prev.h)>1.2||center!==para.center||left-prev.left>h*1.2;
   if(split){flush();para={center,runs:[]}}
   else{const lr=para.runs[para.runs.length-1];if(/[-‐]$/.test(lr.text))lr.text=lr.text.slice(0,-1);else if(!/\s$/.test(lr.text))lr.text+=' '}
   let end=null;
   r.items.forEach(it=>{let t=it.s;if(end!==null&&it.x-end>it.h*0.15&&!/^\s/.test(t))t=' '+t;end=it.x+it.w;const st={size:Math.max(8,Math.round(it.h*2)),bold:!!it.b,italics:!!it.i};const lr=para.runs[para.runs.length-1];if(lr&&lr.size==st.size&&lr.bold==st.bold&&lr.italics==st.italics)lr.text+=t;else para.runs.push({text:t,...st})});
   prev={y:r.y,h,left};
  });
  flush();if(pi<pages.length-1)out.push({br:1});
 });
 return out;
}
/* Simple HTML (from mammoth) -> PDF layout with word wrap, mixed bold/italic, lists, tables, images */
async function zipText(buf,name){const u=new Uint8Array(buf),dv=new DataView(buf),dec=new TextDecoder();let e=u.length-22;while(e>=0&&dv.getUint32(e,true)!==0x06054b50)e--;if(e<0)return'';let p=dv.getUint32(e+16,true);for(let i=dv.getUint16(e+10,true);i>0;i--){const m=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),off=dv.getUint32(p+42,true),fn=dec.decode(u.subarray(p+46,p+46+nl));p+=46+nl+xl+cl;if(fn!==name)continue;const st=off+30+dv.getUint16(off+26,true)+dv.getUint16(off+28,true),data=u.slice(st,st+cs);if(m===0)return dec.decode(data);if(typeof DecompressionStream=='undefined')return'';return await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()}return''}
async function htmlToPdf(html,format,fs,sizes=[]){sizes=[...sizes];
 await load(V+'jspdf.umd.min.js');await load(V+'jspdf.plugin.autotable.min.js');
 const doc=await pdfDoc({format}),W=doc.internal.pageSize.getWidth(),H=doc.internal.pageSize.getHeight(),m=56;let y=m;
 const body=new DOMParser().parseFromString(html,'text/html').body;
 const ensure=h=>{if(y+h>H-m){doc.addPage();y=m}};
 const runsOf=(node,st={})=>{const r=[];node.childNodes.forEach(n=>{if(n.nodeType==3)r.push({t:n.textContent,b:st.b,i:st.i});else if(n.nodeType==1){const tg=n.tagName;if(tg=='BR')r.push({br:1});else if(tg=='IMG')r.push({img:n.getAttribute('src')});else if(!/^(UL|OL|TABLE)$/.test(tg))r.push(...runsOf(n,{b:st.b||tg=='STRONG'||tg=='B',i:st.i||tg=='EM'||tg=='I'}))}});return r};
 const face=r=>r.b&&r.i?'bolditalic':r.b?'bold':r.i?'italic':'normal';
 const image=async(src,x,width)=>{const img=await new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src});const sz=sizes.shift();if(!img||!img.naturalWidth)return;let w=sz?sz[0]:img.naturalWidth*0.75,h=sz?sz[1]:w*img.naturalHeight/img.naturalWidth;if(w>width){h=h*width/w;w=width}if(h>H-2*m){h=H-2*m;w=h*img.naturalWidth/img.naturalHeight}ensure(h);try{const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;const x2=c.getContext('2d');x2.fillStyle='#fff';x2.fillRect(0,0,c.width,c.height);x2.drawImage(img,0,0);doc.addImage(c.toDataURL('image/jpeg',0.9),'JPEG',x,y,w,h);y+=h+6}catch(e){}};
 const flow=async(runs,x,width,size)=>{const lh=size*1.4;let line=[],lw=0;
  const put=()=>{while(line.length&&line[line.length-1].t==' ')lw-=line.pop().w;ensure(lh);let cx=x;line.forEach(w=>{doc.setFont('bvp',w.f);doc.setFontSize(size);doc.text(w.t,cx,y+size*1.05);cx+=w.w});y+=lh;line=[];lw=0};
  for(const r of runs){if(r.br){put();continue}if(r.img){if(line.length)put();await image(r.img,x,width);continue}
   const f=face(r);doc.setFont('bvp',f);doc.setFontSize(size);
   for(const p of r.t.split(/(\s+)/)){if(!p)continue;if(/^\s+$/.test(p)){if(line.length){const w=doc.getTextWidth(' ');line.push({t:' ',w,f});lw+=w}continue}
    let t=p,w=doc.getTextWidth(t);if(lw+w>width&&line.length)put();
    while(w>width){let k=t.length;while(k>1&&doc.getTextWidth(t.slice(0,k))>width)k--;line.push({t:t.slice(0,k),w:doc.getTextWidth(t.slice(0,k)),f});put();t=t.slice(k);w=doc.getTextWidth(t)}
    line.push({t,w,f});lw+=w}}
  if(line.length)put()};
 const block=async(n,ind=0)=>{const tg=n.tagName,x=m+ind,width=W-2*m-ind;
  if(/^H[1-6]$/.test(tg)){const s=[fs*1.9,fs*1.55,fs*1.3,fs*1.15,fs*1.05,fs][tg[1]-1];y+=s*0.5;ensure(s*2.4);await flow(runsOf(n,{b:true}),x,width,s);y+=s*0.25}
  else if(tg=='P'){if(!n.textContent.trim()&&!n.querySelector('img')){y+=fs*0.8;return}await flow(runsOf(n),x,width,fs);y+=fs*0.55}
  else if(tg=='UL'||tg=='OL'){let k=1;for(const li of n.children){const mark=tg=='OL'?(k++)+'.':'•';ensure(fs*1.4);doc.setFont('bvp','normal');doc.setFontSize(fs);doc.text(mark,x+4,y+fs*1.05);await flow(runsOf(li),x+20,width-20,fs);for(const s of li.querySelectorAll(':scope > ul, :scope > ol'))await block(s,ind+20)}y+=fs*0.4}
  else if(tg=='TABLE'){const rows=[...n.querySelectorAll('tr')].map(tr=>[...tr.children].map(td=>td.textContent.trim()));if(rows.length){doc.autoTable({startY:y,body:rows,margin:{left:x,right:m,top:m,bottom:m},theme:'grid',styles:{font:'bvp',fontStyle:'normal',fontSize:fs-1,cellPadding:4,lineColor:[200,205,220],lineWidth:0.5,textColor:20}});y=doc.lastAutoTable.finalY+fs}}
  else if(n.children.length)for(const c of n.children)await block(c,ind);
  else if(n.textContent.trim()){await flow(runsOf(n),x,width,fs);y+=fs*0.55}};
 for(const c of body.children)await block(c);
 return doc;
}
const PDF_FIRST=['pdf-sang-word','pdf-sang-excel','word-sang-pdf','excel-sang-pdf'];

tool('pdf-sang-word','pdf-to-word','pdf',L('PDF sang Word','PDF to Word'),L('Chuyển tệp PDF thành tài liệu Word (.docx) chỉnh sửa được, giữ đoạn văn, cỡ chữ, chữ đậm, nghiêng và ngắt trang.','Convert a PDF into an editable Word document (.docx), keeping paragraphs, font sizes, bold, italics and page breaks.'),'pdf to word docx doc chuyen pdf sang word convert',
drop('f','application/pdf,.pdf',L('tệp PDF','PDF file'))+`<p class="note" id="st">${L('Tệp được xử lý ngay trên máy bạn, không tải lên đâu cả.','Your file is processed on your device and never uploaded.')}</p><div class="btns"><button class="pri" id="dl" disabled>${L('Tải Word (.docx)','Download Word (.docx)')}</button></div><div class="doc-pv" id="pv"></div>`,
el=>{const g=i=>el.querySelector(i);
 bindDrop(el,'f',async f=>{g('#dl').disabled=true;g('#pv').innerHTML='';status(el,L('Đang đọc…','Reading…'));try{const [pages]=await Promise.all([pdfPages(f,(i,n)=>status(el,L(`Đang đọc trang ${i}/${n}…`,`Reading page ${i}/${n}…`)),true),load(V+'docx.umd.js')]);const paras=pdfParagraphs(pages);
  if(!paras.some(p=>p.runs&&p.runs.length)){status(el,L('Không tìm thấy chữ. Có thể đây là PDF ảnh scan, cần công cụ nhận dạng chữ (OCR).','No text found. This may be a scanned PDF that needs OCR.'),1);return}
  const {Document,Packer,Paragraph,TextRun,AlignmentType,PageBreak}=docx;
  const kids=paras.map(p=>p.br?new Paragraph({children:[new PageBreak()]}):new Paragraph({alignment:p.center?AlignmentType.CENTER:AlignmentType.LEFT,spacing:{after:120},children:p.runs.map(r=>new TextRun({text:r.text,size:r.size,...(r.bold?{bold:true}:{}),...(r.italics?{italics:true}:{})}))}));
  const d=new Document({styles:{default:{document:{run:{font:'Arial'}}}},sections:[{properties:{page:{size:{width:Math.round(pages.w*20),height:Math.round(pages.h*20)},margin:{top:1000,bottom:1000,left:1100,right:1100}}},children:kids}]});
  const blob=await Packer.toBlob(d);g('#dl').disabled=false;g('#dl').onclick=()=>dl(blob,baseName(f)+'.docx');
  g('#pv').innerHTML=paras.slice(0,60).map(p=>p.br?'<hr>':`<p style="${p.center?'text-align:center;':''}">${p.runs.map(r=>`<span style="font-size:${Math.min(28,Math.max(12,r.size/2*1.1))}px;${r.bold?'font-weight:700;':''}${r.italics?'font-style:italic;':''}">${esc(r.text)}</span>`).join('')}</p>`).join('');
  status(el,L(`Xong: ${pages.length} trang, ${paras.filter(p=>!p.br).length} đoạn. Xem trước nội dung bên dưới.`,`Done: ${pages.length} page${pages.length>1?'s':''}, ${paras.filter(p=>!p.br).length} paragraphs. Preview below.`))}catch(e){status(el,e.message,1)}})},
[L('Chọn hoặc kéo thả tệp PDF.','Choose or drop a PDF file.'),L('Đợi vài giây để chuyển đổi, xem trước nội dung.','Wait a few seconds and check the preview.'),L('Bấm Tải Word để lấy tệp .docx.','Press Download Word to get the .docx file.'),L('Hình ảnh và bảng phức tạp chưa được giữ nguyên; PDF ảnh scan cần OCR.','Images and complex tables are not kept yet; scanned PDFs need OCR.')]);

tool('word-sang-pdf','word-to-pdf','pdf',L('Word sang PDF','Word to PDF'),L('Chuyển tài liệu Word (.docx) thành PDF, giữ tiêu đề, chữ đậm, nghiêng, danh sách, bảng và hình ảnh, hỗ trợ đầy đủ tiếng Việt.','Convert a Word document (.docx) to PDF, keeping headings, bold, italics, lists, tables and images, with full Vietnamese support.'),'word to pdf docx to pdf doc chuyen word sang pdf convert',
drop('f','.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document',L('tệp Word .docx','Word .docx file'))+`<p class="note" id="st">${L('Tệp được xử lý ngay trên máy bạn, không tải lên đâu cả.','Your file is processed on your device and never uploaded.')}</p><div class="row" style="margin-top:12px"><div><label for="ps">${L('Khổ giấy','Page size')}</label><select id="ps"><option value="a4">A4</option><option value="letter">Letter</option></select></div><div><label for="fs">${L('Cỡ chữ','Font size')}</label><select id="fs"><option>10</option><option selected>11</option><option>12</option><option>13</option></select></div></div><div class="btns"><button class="pri" id="g" disabled>${L('Tạo PDF','Create PDF')}</button><button id="dl" disabled>${L('Tải PDF','Download PDF')}</button></div><div id="pv"></div>`,
el=>{let html='',name='tai-lieu',sizes=[];const g=i=>el.querySelector(i);
 bindDrop(el,'f',async f=>{name=baseName(f);status(el,L('Đang đọc…','Reading…'));try{if(!/\.docx$/i.test(f.name))throw new Error(L('Chỉ hỗ trợ tệp .docx. Tệp .doc cũ hãy mở bằng Word và lưu lại dạng .docx.','Only .docx is supported. Open old .doc files in Word and save as .docx.'));await load(V+'mammoth.browser.min.js');const buf=await f.arrayBuffer();html=(await mammoth.convertToHtml({arrayBuffer:buf})).value;try{sizes=[...(await zipText(buf,'word/document.xml')).matchAll(/<wp:extent cx="(\d+)" cy="(\d+)"/g)].map(m=>[m[1]/12700,m[2]/12700])}catch(e){sizes=[]}g('#g').disabled=false;g('#g').click()}catch(e){status(el,e.message||L('Không đọc được tệp này.','Could not read this file.'),1)}});
 const rerun=()=>{if(html)g('#g').click()};g('#ps').onchange=rerun;g('#fs').onchange=rerun;
 g('#g').onclick=async()=>{status(el,L('Đang tạo…','Creating…'));try{const doc=await htmlToPdf(html,g('#ps').value,+g('#fs').value,sizes);pageNums(doc);preview(el,doc,name+'.pdf');status(el,L(`Xong: ${doc.getNumberOfPages()} trang.`,`Done: ${doc.getNumberOfPages()} page${doc.getNumberOfPages()>1?'s':''}.`))}catch(e){status(el,e.message,1)}}},
[L('Chọn hoặc kéo thả tệp Word (.docx).','Choose or drop a Word (.docx) file.'),L('PDF được tạo ngay, xem trước bên dưới.','The PDF is created right away; check the preview.'),L('Đổi khổ giấy hoặc cỡ chữ nếu cần, rồi bấm Tải PDF.','Change page size or font size if needed, then Download PDF.'),L('Font, màu chữ và căn lề của Word được chuẩn hóa theo mẫu của trang.','Word fonts, colours and alignment are normalised to a clean layout.')]);

tool('pdf-sang-van-ban','pdf-to-text','pdf',L('PDF sang văn bản','PDF to text'),L('Lấy toàn bộ chữ trong tệp PDF, giữ xuống dòng và đoạn văn, tải về dạng .txt.','Extract all the text from a PDF, keeping line and paragraph breaks, and download it as .txt.'),'pdf to text extract chuyen pdf sang word van ban txt',
drop('f','application/pdf,.pdf',L('tệp PDF','PDF file'))+`<p class="note" id="st">${L('Tệp được xử lý ngay trên máy bạn, không tải lên đâu cả.','Your file is processed on your device and never uploaded.')}</p><div class="check"><label><input type="checkbox" id="pb" checked> ${L('Ghi số trang','Mark page numbers')}</label></div><textarea id="o" placeholder="${L('Văn bản sẽ hiện ở đây','The text will appear here')}"></textarea><div class="btns"><button class="pri" id="c">${L('Sao chép','Copy')}</button><button id="d">${L('Tải .txt','Download .txt')}</button></div>`,
el=>{let pages=null,name='van-ban';const o=el.querySelector('#o');
 const render=()=>{if(!pages)return;const mark=el.querySelector('#pb').checked;o.value=pages.map((items,i)=>{const rows=pdfRows(items);let s='',prev=null;rows.forEach(r=>{if(prev&&prev.y-r.y>Math.max(r.h,prev.h)*1.8)s+='\n';s+=rowText(r)+'\n';prev=r});return(mark?`--- ${L('Trang','Page')} ${i+1} ---\n`:'')+s.trim()}).join('\n\n');const n=o.value.replace(/---.*---/g,'').trim().length;status(el,n?L(`Xong: ${pages.length} trang, ${n.toLocaleString(NUM)} ký tự.`,`Done: ${pages.length} page${pages.length>1?'s':''}, ${n.toLocaleString(NUM)} characters.`):L('Không tìm thấy chữ. Có thể đây là PDF ảnh scan, cần công cụ nhận dạng chữ (OCR).','No text found. This may be a scanned PDF that needs OCR.'),!n)};
 bindDrop(el,'f',async f=>{name=baseName(f);status(el,L('Đang đọc…','Reading…'));try{pages=await pdfPages(f,(i,n)=>status(el,L(`Đang đọc trang ${i}/${n}…`,`Reading page ${i}/${n}…`)));render()}catch(e){status(el,e.message,1)}});
 el.querySelector('#pb').onchange=render;el.querySelector('#c').onclick=()=>copy(o.value);el.querySelector('#d').onclick=()=>dl(new Blob(['\ufeff'+o.value],{type:'text/plain;charset=utf-8'}),name+'.txt')},
[L('Chọn hoặc kéo thả tệp PDF.','Choose or drop a PDF file.'),L('Chữ được lấy ra ngay trên trình duyệt.','The text is extracted right in your browser.'),L('Sao chép hoặc tải về tệp .txt.','Copy it or download a .txt file.'),L('PDF dạng ảnh scan không có chữ để lấy, cần OCR.','Scanned image PDFs contain no text and need OCR.')]);

tool('pdf-sang-excel','pdf-to-excel','pdf',L('PDF sang Excel','PDF to Excel'),L('Nhận diện bảng trong PDF và chuyển thành tệp Excel (.xlsx) hoặc CSV.','Detect tables in a PDF and turn them into an Excel (.xlsx) or CSV file.'),'pdf to excel xlsx csv bang tinh table spreadsheet',
drop('f','application/pdf,.pdf',L('tệp PDF','PDF file'))+`<p class="note" id="st">${L('Tệp được xử lý ngay trên máy bạn, không tải lên đâu cả.','Your file is processed on your device and never uploaded.')}</p><div class="check"><label><input type="checkbox" id="sp" checked> ${L('Mỗi trang PDF một trang tính','One sheet per PDF page')}</label><label><input type="checkbox" id="nm" checked> ${L('Chuyển chữ số thành số','Convert numbers')}</label></div><div id="pv"></div><div class="btns"><button class="pri" id="x" disabled>${L('Tải Excel (.xlsx)','Download Excel (.xlsx)')}</button><button id="cv" disabled>${L('Tải CSV','Download CSV')}</button></div>`,
el=>{let pages=null,name='bang-tinh',sheets=[];const g=i=>el.querySelector(i);
 const render=()=>{if(!pages)return;const nm=g('#nm').checked;sheets=g('#sp').checked?pages.map((p,i)=>[`${L('Trang','Page')} ${i+1}`,pdfTable(p,nm)]):[[L('Trang tính','Sheet')+' 1',pages.flatMap(p=>pdfTable(p,nm))]];const rows=sheets.reduce((a,s)=>a+s[1].length,0);status(el,rows?L(`Tìm thấy ${rows.toLocaleString(NUM)} dòng trên ${pages.length} trang. Xem trước trang đầu:`,`Found ${rows.toLocaleString(NUM)} rows on ${pages.length} pages. Preview of the first sheet:`):L('Không tìm thấy chữ. Có thể đây là PDF ảnh scan.','No text found. This may be a scanned PDF.'),!rows);g('#pv').innerHTML=rows?tableHTML(sheets.find(s=>s[1].length)[1]):'';g('#x').disabled=g('#cv').disabled=!rows};
 bindDrop(el,'f',async f=>{name=baseName(f);status(el,L('Đang đọc…','Reading…'));try{[pages]=await Promise.all([pdfPages(f,(i,n)=>status(el,L(`Đang đọc trang ${i}/${n}…`,`Reading page ${i}/${n}…`))),load(V+'xlsx.full.min.js')]);render()}catch(e){status(el,e.message,1)}});
 el.querySelector('.check').onchange=render;
 g('#x').onclick=()=>{const wb=XLSX.utils.book_new();sheets.forEach(([n,r])=>XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(r.length?r:[['']]),n.slice(0,31)));XLSX.writeFile(wb,name+'.xlsx')};
 g('#cv').onclick=()=>{const all=sheets.flatMap(s=>s[1]);dl(new Blob(['\ufeff'+XLSX.utils.sheet_to_csv(XLSX.utils.aoa_to_sheet(all))],{type:'text/csv;charset=utf-8'}),name+'.csv')}},
[L('Chọn tệp PDF có bảng (hóa đơn, báo cáo, sao kê…).','Choose a PDF with tables (invoices, reports, statements…).'),L('Xem trước bảng đã nhận diện.','Check the detected table in the preview.'),L('Tải về Excel hoặc CSV.','Download as Excel or CSV.'),L('Bảng phức tạp (ô gộp, nhiều dòng trong một ô) có thể cần chỉnh lại trong Excel.','Complex tables (merged cells, wrapped text) may need tidying in Excel.')]);

tool('van-ban-sang-pdf','text-to-pdf','pdf',L('Văn bản sang PDF','Text to PDF'),L('Tạo tệp PDF từ văn bản hoặc tệp .txt, hỗ trợ đầy đủ tiếng Việt, chọn khổ giấy và cỡ chữ.','Create a PDF from text or a .txt file, with full Vietnamese support, page size and font size options.'),'text to pdf txt to pdf tao pdf word to pdf',
`<div class="row"><div><label for="ti">${L('Tiêu đề (không bắt buộc)','Title (optional)')}</label><input id="ti" type="text" value="${L('Biên bản họp','Meeting notes')}"></div><div style="flex:0 1 220px"><label class="btn up" style="margin-top:22px">${L('Mở tệp .txt','Open .txt file')}<input type="file" id="tf" accept=".txt,.md,.csv,text/plain" hidden></label></div></div><div style="margin-top:12px"><label for="t">${L('Nội dung','Content')}</label><textarea id="t">${L('Thời gian: 9 giờ sáng thứ Hai\nThành phần: nhóm sản phẩm\n\n1. Rà soát tiến độ tuần trước.\n2. Thống nhất kế hoạch ra mắt tính năng chuyển đổi PDF.\n3. Phân công kiểm thử trên điện thoại và máy tính.','Time: 9 am Monday\nAttendees: product team\n\n1. Review last week\u2019s progress.\n2. Agree on the launch plan for the PDF converter.\n3. Assign testing on phones and computers.')}</textarea></div><div class="row" style="margin-top:12px"><div><label for="ps">${L('Khổ giấy','Page size')}</label><select id="ps"><option value="a4">A4</option><option value="letter">Letter</option><option value="a5">A5</option></select></div><div><label for="fs">${L('Cỡ chữ','Font size')}</label><select id="fs"><option>10</option><option>11</option><option selected>12</option><option>14</option><option>16</option></select></div><div><label for="mg">${L('Lề','Margins')}</label><select id="mg"><option value="40">${L('Hẹp','Narrow')}</option><option value="60" selected>${L('Vừa','Normal')}</option><option value="80">${L('Rộng','Wide')}</option></select></div></div><div class="btns"><button class="pri" id="g">${L('Tạo PDF','Create PDF')}</button><button id="dl" disabled>${L('Tải PDF','Download PDF')}</button></div><p class="note" id="st"></p><div id="pv"></div>`,
el=>{const g=i=>el.querySelector(i);
 g('#tf').onchange=async e=>{const f=e.target.files[0];if(f){g('#t').value=await f.text();if(!g('#ti').value)g('#ti').value=baseName(f)}};
 g('#g').onclick=async()=>{status(el,L('Đang tạo…','Creating…'));try{const doc=await pdfDoc({format:g('#ps').value}),m=+g('#mg').value,fs=+g('#fs').value,W=doc.internal.pageSize.getWidth(),H=doc.internal.pageSize.getHeight(),lh=fs*1.45;let y=m;const ti=g('#ti').value.trim();
  if(ti){doc.setFont('bvp','bold');doc.setFontSize(fs*1.6);doc.splitTextToSize(ti,W-2*m).forEach(l=>{doc.text(l,m,y+fs*1.6);y+=fs*2.1});y+=fs*0.8;doc.setFont('bvp','normal')}
  doc.setFontSize(fs);g('#t').value.split('\n').forEach(p=>{const lines=p.trim()?doc.splitTextToSize(p,W-2*m):[''];lines.forEach(l=>{if(y+lh>H-m){doc.addPage();y=m}doc.text(l,m,y+fs);y+=lh})});
  pageNums(doc);preview(el,doc,(noAccent(ti).replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').toLowerCase()||'van-ban')+'.pdf');status(el,L(`Xong: ${doc.getNumberOfPages()} trang.`,`Done: ${doc.getNumberOfPages()} page${doc.getNumberOfPages()>1?'s':''}.`))}catch(e){status(el,e.message,1)}}},
[L('Dán văn bản hoặc mở tệp .txt.','Paste text or open a .txt file.'),L('Chọn khổ giấy, cỡ chữ và lề.','Pick the page size, font size and margins.'),L('Bấm Tạo PDF, xem trước rồi tải về.','Press Create PDF, check the preview, then download.')]);

tool('excel-sang-pdf','excel-to-pdf','pdf',L('Excel sang PDF','Excel to PDF'),L('Chuyển tệp Excel (.xlsx, .xls), CSV hoặc ODS thành PDF dạng bảng, hỗ trợ tiếng Việt.','Turn an Excel (.xlsx, .xls), CSV or ODS file into a tidy PDF table, with Vietnamese support.'),'excel to pdf xlsx csv to pdf bang tinh spreadsheet',
drop('f','.xlsx,.xls,.csv,.ods',L('Excel, CSV hoặc ODS','Excel, CSV or ODS'))+`<p class="note" id="st">${L('Tệp được xử lý ngay trên máy bạn, không tải lên đâu cả.','Your file is processed on your device and never uploaded.')}</p><div class="row" style="margin-top:12px"><div><label for="sh">${L('Trang tính','Sheet')}</label><select id="sh"></select></div><div><label for="or">${L('Hướng giấy','Orientation')}</label><select id="or"><option value="landscape">${L('Ngang','Landscape')}</option><option value="portrait">${L('Dọc','Portrait')}</option></select></div><div><label for="fz">${L('Cỡ chữ','Font size')}</label><select id="fz"><option>7</option><option>8</option><option selected>9</option><option>10</option><option>11</option></select></div></div><div class="check"><label><input type="checkbox" id="hd" checked> ${L('Dòng đầu là tiêu đề cột','First row is a header')}</label></div><div id="tb"></div><div class="btns"><button class="pri" id="g" disabled>${L('Tạo PDF','Create PDF')}</button><button id="dl" disabled>${L('Tải PDF','Download PDF')}</button></div><div id="pv"></div>`,
el=>{let wb=null,name='bang-tinh';const g=i=>el.querySelector(i);
 const rows=()=>{const r=XLSX.utils.sheet_to_json(wb.Sheets[g('#sh').value],{header:1,raw:false,defval:'',blankrows:false});const w=Math.max(0,...r.map(x=>x.length));return r.map(x=>{const y=[...x];while(y.length<w)y.push('');return y})};
 const show=()=>{const r=rows();g('#tb').innerHTML=r.length?tableHTML(r,20):'';status(el,L(`${r.length.toLocaleString(NUM)} dòng, ${r[0]?.length||0} cột.`,`${r.length.toLocaleString(NUM)} rows, ${r[0]?.length||0} columns.`),!r.length);g('#g').disabled=!r.length};
 bindDrop(el,'f',async f=>{name=baseName(f);status(el,L('Đang đọc…','Reading…'));try{await load(V+'xlsx.full.min.js');wb=/\.(csv|txt)$/i.test(f.name)?XLSX.read((await f.text()).replace(/^\ufeff/,''),{type:'string',raw:true}):XLSX.read(new Uint8Array(await f.arrayBuffer()),{type:'array'});g('#sh').innerHTML=wb.SheetNames.map(n=>`<option>${esc(n)}</option>`).join('');show()}catch(e){status(el,L('Không đọc được tệp này.','Could not read this file.'),1)}});
 g('#sh').onchange=show;
 g('#g').onclick=async()=>{status(el,L('Đang tạo…','Creating…'));try{await load(V+'jspdf.umd.min.js');await load(V+'jspdf.plugin.autotable.min.js');const doc=await pdfDoc({format:'a4',orientation:g('#or').value});const r=rows(),hd=g('#hd').checked,fz=+g('#fz').value;
  doc.autoTable({head:hd?[r[0]]:undefined,body:hd?r.slice(1):r,margin:{top:36,left:28,right:28,bottom:40},styles:{font:'bvp',fontStyle:'normal',fontSize:fz,cellPadding:3,overflow:'linebreak'},headStyles:{font:'bvp',fontStyle:'bold',fillColor:[11,20,51],textColor:255},alternateRowStyles:{fillColor:[242,244,251]}});
  pageNums(doc);preview(el,doc,name+'.pdf');status(el,L(`Xong: ${doc.getNumberOfPages()} trang.`,`Done: ${doc.getNumberOfPages()} page${doc.getNumberOfPages()>1?'s':''}.`))}catch(e){status(el,e.message,1)}}},
[L('Chọn tệp Excel, CSV hoặc ODS.','Choose an Excel, CSV or ODS file.'),L('Chọn trang tính, hướng giấy và cỡ chữ.','Pick the sheet, orientation and font size.'),L('Bấm Tạo PDF, xem trước rồi tải về.','Press Create PDF, check the preview, then download.'),L('Bảng rộng nên chọn giấy ngang và chữ nhỏ.','Wide tables fit best in landscape with a small font.')]);

/* ----- text ----- */
tool('dem-tu','word-counter','txt',L('Đếm từ','Word counter'),L('Đếm số từ, ký tự, câu, đoạn và ước tính thời gian đọc.','Count words, characters, sentences and paragraphs, and estimate reading time.'),'word counter dem chu ky tu character count',
`<label for="t">${L('Văn bản','Text')}</label><textarea id="t" placeholder="${L('Dán hoặc gõ văn bản vào đây…','Paste or type your text here…')}">${L('Tiệm Công Cụ giúp bạn xử lý những việc nhỏ mỗi ngày: đếm chữ cho bài viết, tạo mật khẩu mạnh, kiểm tra thẻ meta trước khi đăng bài. Mọi thứ chạy ngay trong trình duyệt.\n\nKhông cần cài đặt, không cần đăng ký.','TiemTool handles the small jobs of every day: counting words in an article, making strong passwords, checking meta tags before you publish. Everything runs right in your browser.\n\nNothing to install, no sign-up.')}</textarea><div class="stats" id="s"></div><div class="btns"><button id="c">${L('Sao chép','Copy')}</button><button id="x">${L('Xóa','Clear')}</button></div>`,
el=>{const t=el.querySelector('#t'),s=el.querySelector('#s');const f=()=>{const v=t.value,w=words(v).length;const d=[[w,L('từ','words')],[v.length,L('ký tự','characters')],[v.replace(/\s/g,'').length,L('ký tự không khoảng trắng','characters without spaces')],[(v.match(/[^.!?…]+[.!?…]+/g)||[]).length||(v.trim()?1:0),L('câu','sentences')],[v.split(/\n\s*\n/).filter(x=>x.trim()).length,L('đoạn','paragraphs')],[Math.max(1,Math.round(w/200))+L(' phút',' min'),L('thời gian đọc','reading time')]];s.innerHTML=d.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')};t.oninput=f;f();el.querySelector('#c').onclick=()=>copy(t.value);el.querySelector('#x').onclick=()=>{t.value='';f();t.focus()}},
[L('Dán văn bản vào ô.','Paste your text into the box.'),L('Kết quả cập nhật ngay khi bạn gõ.','Results update as you type.'),L('Thời gian đọc tính theo 200 từ mỗi phút.','Reading time assumes 200 words per minute.')]);

tool('doi-kieu-chu','convert-case','txt',L('Đổi kiểu chữ','Convert case'),L('Chuyển văn bản sang CHỮ HOA, chữ thường, Viết Hoa Đầu Từ, câu thường và nhiều kiểu khác.','Change text to UPPERCASE, lowercase, Title Case, Sentence case and more.'),'convert case uppercase lowercase title case hoa thuong',
`<label for="t">${L('Văn bản','Text')}</label><textarea id="t">${L('đây là một câu ví dụ. hãy thử bấm các nút bên dưới!','this is an example sentence. try the buttons below!')}</textarea><div class="btns" id="b"></div>`,
el=>{const t=el.querySelector('#t'),lc=s=>s.toLocaleLowerCase(LANG),uc=s=>s.toLocaleUpperCase(LANG);const M=[[L('CHỮ HOA','UPPERCASE'),uc],[L('chữ thường','lowercase'),lc],[L('Viết Hoa Đầu Từ','Title Case'),s=>lc(s).replace(/(^|\s)(\p{L})/gu,(m,a,b)=>a+uc(b))],[L('Kiểu câu','Sentence case'),s=>lc(s).replace(/(^\s*|[.!?]\s+)(\p{L})/gu,(m,a,b)=>a+uc(b))],[L('xEn kẼ','aLtErNaTiNg'),s=>[...s].map((c,i)=>i%2?uc(c):lc(c)).join('')],[L('Bỏ dấu','Remove accents'),noAccent],[L('Đảo ngược','Reverse'),s=>[...s].reverse().join('')]];const b=el.querySelector('#b');b.innerHTML=M.map((m,i)=>`<button data-i="${i}">${m[0]}</button>`).join('')+`<button class="pri" id="c">${L('Sao chép','Copy')}</button>`;b.onclick=e=>{const i=e.target.dataset.i;if(i!=null)t.value=M[i][1](t.value)};el.querySelector('#c').onclick=()=>copy(t.value)},
[L('Dán văn bản.','Paste your text.'),L('Bấm kiểu chữ muốn chuyển.','Pick the case you want.'),L('Bấm Sao chép để lấy kết quả.','Press Copy to take the result.')]);

const LOREM='lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(' ');
const VIET='mặt trời buổi sáng chiếu qua hàng cây con đường nhỏ dẫn ra cánh đồng gió thổi nhẹ người đi chợ sớm tiếng cười vang bên bờ sông chiếc thuyền chậm rãi trôi mùa lúa chín vàng bầu trời trong xanh câu chuyện cũ được kể lại bên ấm trà nóng'.split(' ');
tool('lorem-ipsum','lorem-ipsum','txt',L('Tạo văn bản mẫu','Lorem ipsum generator'),L('Tạo đoạn văn giả Lorem Ipsum hoặc văn bản mẫu tiếng Việt để dàn trang.','Generate Lorem Ipsum or Vietnamese placeholder text for layouts.'),'lorem ipsum placeholder dummy text van ban gia',
`<div class="row"><div><label for="n">${L('Số lượng','Amount')}</label><input id="n" type="number" value="3" min="1" max="100"></div><div><label for="u">${L('Đơn vị','Unit')}</label><select id="u"><option value="p">${L('Đoạn văn','Paragraphs')}</option><option value="s">${L('Câu','Sentences')}</option><option value="w">${L('Từ','Words')}</option></select></div><div><label for="l">${L('Ngôn ngữ','Language')}</label><select id="l"><option value="la">Lorem Ipsum</option><option value="vi">${L('Tiếng Việt','Vietnamese')}</option></select></div></div><div class="btns"><button class="pri" id="g">${L('Tạo','Generate')}</button><button id="c">${L('Sao chép','Copy')}</button></div><div class="out prose" id="o"></div>`,
el=>{const o=el.querySelector('#o');const pick=a=>a[Math.random()*a.length|0];const sen=d=>{const n=8+Math.random()*10|0;const s=Array.from({length:n},()=>pick(d)).join(' ');return s[0].toUpperCase()+s.slice(1)+'.'};const g=()=>{const n=Math.min(100,Math.max(1,+el.querySelector('#n').value||1)),u=el.querySelector('#u').value,la=el.querySelector('#l').value,d=la=='la'?LOREM:VIET;let r;if(u=='w')r=Array.from({length:n},(_,i)=>la=='la'&&i<5?LOREM[i]:pick(d)).join(' ');else if(u=='s')r=Array.from({length:n},()=>sen(d)).join(' ');else r=Array.from({length:n},()=>Array.from({length:4+Math.random()*3|0},()=>sen(d)).join(' ')).join('\n\n');if(la=='la'&&u!='w')r='Lorem ipsum dolor sit amet, '+r[0].toLowerCase()+r.slice(1);o.textContent=r};el.querySelector('#g').onclick=g;el.querySelector('#c').onclick=()=>copy(o.textContent);g()},
[L('Chọn số lượng và đơn vị.','Pick the amount and unit.'),L('Chọn Lorem Ipsum hoặc tiếng Việt.','Pick Lorem Ipsum or Vietnamese.'),L('Bấm Tạo rồi Sao chép.','Press Generate, then Copy.')]);

tool('doc-van-ban','text-to-speech','txt',L('Đọc văn bản thành tiếng','Text to speech'),L('Chuyển văn bản thành giọng nói bằng các giọng có sẵn trên thiết bị, có giọng tiếng Việt nếu máy hỗ trợ.','Read text aloud with the voices on your device, in many languages.'),'text to speech tts voice read aloud giong noi doc',
`<label for="t">${L('Văn bản','Text')}</label><textarea id="t">${L('Xin chào! Đây là công cụ đọc văn bản thành tiếng của Tiệm Công Cụ.','Hello! This is the TiemTool text to speech tool.')}</textarea><div class="row" style="margin-top:12px"><div><label for="v">${L('Giọng đọc','Voice')}</label><select id="v"></select></div><div><label for="r">${L('Tốc độ','Speed')} <span id="rv">1</span>×</label><input id="r" type="range" min="0.5" max="2" step="0.1" value="1" style="width:100%"></div></div><div class="btns"><button class="pri" id="p">${L('Đọc','Speak')}</button><button id="s">${L('Dừng','Stop')}</button></div><p class="note" id="n"></p>`,
el=>{const S=window.speechSynthesis,v=el.querySelector('#v'),n=el.querySelector('#n');if(!S){n.textContent=L('Trình duyệt này không hỗ trợ đọc văn bản.','This browser does not support speech.');return}let VO=[];const want=EN?/^en/i:/^vi/i;const ld=()=>{VO=S.getVoices();const k=VO.findIndex(x=>want.test(x.lang));v.innerHTML=VO.map((x,i)=>`<option value="${i}" ${i==k?'selected':''}>${esc(x.name)} (${esc(x.lang)})</option>`).join('');n.textContent=VO.length?(k<0&&!EN?'Máy của bạn chưa có giọng tiếng Việt; hãy cài thêm trong phần cài đặt giọng nói của hệ điều hành.':''):L('Đang tải danh sách giọng…','Loading voices…')};ld();S.onvoiceschanged=ld;const r=el.querySelector('#r');r.oninput=()=>el.querySelector('#rv').textContent=r.value;el.querySelector('#p').onclick=()=>{S.cancel();const u=new SpeechSynthesisUtterance(el.querySelector('#t').value);if(VO[v.value]){u.voice=VO[v.value];u.lang=VO[v.value].lang}u.rate=+r.value;S.speak(u)};el.querySelector('#s').onclick=()=>S.cancel()},
[L('Gõ văn bản.','Type your text.'),L('Chọn giọng và tốc độ.','Pick a voice and speed.'),L('Bấm Đọc.','Press Speak.')]);

const EMO=[['Mặt cười','Smileys','😀 😃 😄 😁 😆 😅 🤣 😂 🙂 😉 😊 😇 🥰 😍 🤩 😘 😋 😜 🤪 🤗 🤔 🤫 😐 😏 😴 😎 🥳 😭 😡 🤯 😱 🥺'],['Cử chỉ','Gestures','👍 👎 👏 🙌 🙏 💪 👌 ✌️ 🤞 🤝 👋 ✍️ 👀 🫶'],['Trái tim','Hearts','❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💔 💖 💯'],['Thiên nhiên','Nature','🌸 🌻 🌴 🍀 🌙 ⭐ ☀️ 🌈 ⚡ 🔥 🌊 🐶 🐱 🐼 🦊 🐟'],['Đồ ăn','Food','🍜 🍚 🍲 🥖 🍕 🍔 ☕ 🧋 🍵 🍉 🥭 🍌 🎂'],['Đồ vật','Objects','📱 💻 ⌚ 📷 💡 📚 ✏️ 📌 🔑 🎁 🎉 🏆 🚀 ✈️ 🏍️ 🚗'],['Ký hiệu','Symbols','✅ ❌ ⚠️ ❓ ❗ ➡️ ⬅️ 🔝 🆕 🆗 🇻🇳']];
tool('bieu-tuong-cam-xuc','emoji','txt',L('Biểu tượng cảm xúc','Emoji picker'),L('Bấm để sao chép biểu tượng cảm xúc dùng trong tin nhắn, bài đăng và tiêu đề.','Click to copy emoji for messages, posts and titles.'),'emoji icon copy bieu tuong',
`<label for="f">${L('Ghép biểu tượng đã chọn','Your picks')}</label><div class="row"><input id="f" type="text" placeholder="${L('Bấm biểu tượng để thêm vào đây','Click an emoji to add it here')}"><button class="pri" id="c" style="flex:0 0 auto">${L('Sao chép','Copy')}</button></div>`+EMO.map(([vi,en,v])=>`<h3 class="h3">${L(vi,en)}</h3><div class="emo">${v.split(' ').map(e=>`<button aria-label="${e}">${e}</button>`).join('')}</div>`).join(''),
el=>{const f=el.querySelector('#f');el.addEventListener('click',e=>{const b=e.target.closest('.emo button');if(b){f.value+=b.textContent;copy(b.textContent)}});el.querySelector('#c').onclick=()=>copy(f.value)},
[L('Bấm một biểu tượng để sao chép ngay.','Click an emoji to copy it.'),L('Biểu tượng cũng được ghép vào ô phía trên để bạn sao chép nhiều cái cùng lúc.','It is also added to the box above so you can copy several at once.')]);

/* ----- special characters & fancy text (kí tự đặc biệt) ----- */
const FX=(()=>{
 const cp=String.fromCodePoint,AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ',az='abcdefghijklmnopqrstuvwxyz';
 // math alphabets: start code points for A, a, 0, plus letters that live elsewhere in Unicode
 const math=(A,a,d,ex={})=>{const m={};for(let i=0;i<26;i++){m[AZ[i]]=ex[AZ[i]]||cp(A+i);if(a)m[az[i]]=ex[az[i]]||cp(a+i)}if(d)for(let i=0;i<10;i++)m[i]=cp(d+i);return m};
 const table=(lo,up,dg)=>{const m={},l=[...lo],u=up?[...up]:l;for(let i=0;i<26;i++){m[az[i]]=l[i];m[AZ[i]]=u[i]}if(dg)[...dg].forEach((c,i)=>m[i]=c);return m};
 const upOnly=(A,d)=>{const m={};for(let i=0;i<26;i++)m[AZ[i]]=m[az[i]]=cp(A+i);if(d)Object.assign(m,d);return m};
 const sub=(s,m,strip)=>{let r='';for(const c of(strip?noAccent(s):s.normalize('NFD')))r+=m[c]??c;return strip?r:r.normalize('NFC')};
 const comb=mk=>s=>[...s.normalize('NFC')].map(c=>/\s/.test(c)?c:c+mk).join('');
 const between=x=>s=>[...s].filter(c=>c!=' ').join(x);
 const circ={0:'⓪'};for(let i=1;i<10;i++)circ[i]=cp(0x245F+i);
 const ncirc={0:'⓿'};for(let i=1;i<10;i++)ncirc[i]=cp(0x2775+i);
 const S=[
  ['bold',L('Chữ đậm','Bold'),s=>sub(s,math(0x1D400,0x1D41A,0x1D7CE))],
  ['italic',L('Chữ nghiêng','Italic'),s=>sub(s,math(0x1D434,0x1D44E,0,{h:'ℎ'}))],
  ['bold-italic',L('Đậm nghiêng','Bold italic'),s=>sub(s,math(0x1D468,0x1D482))],
  ['script',L('Chữ viết tay','Script'),s=>sub(s,math(0x1D49C,0x1D4B6,0,{B:'ℬ',E:'ℰ',F:'ℱ',H:'ℋ',I:'ℐ',L:'ℒ',M:'ℳ',R:'ℛ',e:'ℯ',g:'ℊ',o:'ℴ'}))],
  ['bold-script',L('Viết tay đậm','Bold script'),s=>sub(s,math(0x1D4D0,0x1D4EA))],
  ['gothic-fraktur',L('Chữ cổ (Gothic)','Gothic (Fraktur)'),s=>sub(s,math(0x1D504,0x1D51E,0,{C:'ℭ',H:'ℌ',I:'ℑ',R:'ℜ',Z:'ℨ'}))],
  ['bold-gothic',L('Gothic đậm','Bold Gothic'),s=>sub(s,math(0x1D56C,0x1D586))],
  ['double-struck',L('Chữ viền đôi','Double-struck'),s=>sub(s,math(0x1D538,0x1D552,0x1D7D8,{C:'ℂ',H:'ℍ',N:'ℕ',P:'ℙ',Q:'ℚ',R:'ℝ',Z:'ℤ'}))],
  ['sans-bold',L('Không chân đậm','Sans bold'),s=>sub(s,math(0x1D5D4,0x1D5EE,0x1D7EC))],
  ['sans-italic',L('Không chân nghiêng','Sans italic'),s=>sub(s,math(0x1D608,0x1D622))],
  ['sans-bold-italic',L('Không chân đậm nghiêng','Sans bold italic'),s=>sub(s,math(0x1D63C,0x1D656))],
  ['monospace',L('Chữ máy đánh','Monospace'),s=>sub(s,math(0x1D670,0x1D68A,0x1D7F6))],
  ['small-caps',L('Chữ hoa nhỏ','Small caps'),s=>sub(s,table('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'))],
  ['circled',L('Chữ trong vòng tròn','Circled'),s=>sub(s,{...math(0x24B6,0x24D0),...circ},1)],
  ['black-circles',L('Vòng tròn đen','Black circles'),s=>sub(s,upOnly(0x1F150,ncirc),1)],
  ['squared',L('Chữ trong ô vuông','Squared'),s=>sub(s,upOnly(0x1F130),1)],
  ['black-squares',L('Ô vuông đen','Black squares'),s=>sub(s,upOnly(0x1F170),1)],
  ['wide-full-width',L('Chữ rộng','Wide (full-width)'),s=>[...s].map(c=>c==' '?'\u3000':c>'\x20'&&c<'\x7f'?cp(c.codePointAt(0)+0xFEE0):c).join('')],
  ['tiny-superscript',L('Chữ nhỏ trên cao','Tiny superscript'),s=>sub(s,table('ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᑫʳˢᵗᵘᵛʷˣʸᶻ','ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ','⁰¹²³⁴⁵⁶⁷⁸⁹'),1)],
  ['upside-down',L('Chữ lộn ngược','Upside down'),s=>[...sub(s,table('ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz','∀ꓭƆᗡƎℲ⅁HIſꓘ˥WNOԀῸᴚS⊥∩ΛMX⅄Z','0ƖᄅƐㄣϛ9ㄥ86'),1)].reverse().join('').replace(/[.?!,]/g,c=>({'.':'˙','?':'¿','!':'¡',',':"'"}[c]))],
  ['currency',L('Kiểu tiền tệ','Currency'),s=>sub(s,table('₳฿₵ĐɆ₣₲ⱧłJ₭Ⱡ₥₦Ø₱QⱤ₴₮ɄV₩ӾɎⱫ'),1)],
  ['asian-style',L('Kiểu chữ Hán','Asian style'),s=>sub(s,table('卂乃匚ᗪ乇千Ꮆ卄丨ﾌҜㄥ爪几ㄖ卩Ɋ尺丂ㄒㄩᐯ山乂ㄚ乙'),1)],
  ['faux-cyrillic',L('Kiểu chữ Nga','Faux Cyrillic'),s=>sub(s,table('авcdєfghїjкlмиσpqяѕтцvшхуz','ДБCDΞFGHIJҜLMИФPQЯSTЦVЩЖЧZ'),1)],
  ['faux-greek',L('Kiểu Hy Lạp','Faux Greek'),s=>sub(s,table('αвς∂єƒgнιנкℓмησρqяѕтυνωχуz','ΛBᄃDΣFGΉIJKᄂMПӨPQЯƧƬЦVЩXYZ'),1)],
  ['strikethrough',L('Gạch ngang','Strikethrough'),comb('\u0336')],
  ['underline',L('Gạch chân','Underline'),comb('\u0332')],
  ['double-underline',L('Gạch chân đôi','Double underline'),comb('\u0333')],
  ['slashed',L('Gạch chéo','Slashed'),comb('\u0338')],
  ['wavy',L('Gợn sóng','Wavy'),comb('\u0334')],
  ['dotted',L('Chấm trên đầu','Dotted'),comb('\u0307')],
  ['hearts-between',L('Tim xen giữa','Hearts between'),between('♥')],
  ['stars-between',L('Sao xen giữa','Stars between'),between('★')],
  ['subscript',L('Chữ nhỏ dưới thấp','Tiny subscript'),s=>sub(s,{a:'ₐ',e:'ₑ',h:'ₕ',i:'ᵢ',j:'ⱼ',k:'ₖ',l:'ₗ',m:'ₘ',n:'ₙ',o:'ₒ',p:'ₚ',r:'ᵣ',s:'ₛ',t:'ₜ',u:'ᵤ',v:'ᵥ',x:'ₓ',0:'₀',1:'₁',2:'₂',3:'₃',4:'₄',5:'₅',6:'₆',7:'₇',8:'₈',9:'₉'},1)],
  ['zalgo',L('Chữ ma quái (Zalgo)','Glitch (Zalgo)'),s=>{let h=7;for(const c of s)h=(h*31+c.codePointAt(0))>>>0;const r=()=>(h=(h*1103515245+12345)>>>0)/4294967296,up='\u030d\u030e\u0304\u0305\u033f\u0311\u0306\u0310\u0352\u0357\u0351\u0307\u0308\u030a\u0342\u0343\u0344\u034a\u034b\u034c\u0303\u0302\u030c\u0350\u0300\u0301\u030b\u030f\u0312\u0313',dn='\u0316\u0317\u0318\u0319\u031c\u031d\u031e\u031f\u0320\u0324\u0325\u0326\u0329\u032a\u032b\u032c\u032d\u032e\u032f\u0330\u0331\u0332\u0333\u0339\u033a\u033b\u033c\u0345\u0347\u0348';return [...s.normalize('NFC')].map(c=>/\s/.test(c)?c:c+Array.from({length:1+r()*3|0},()=>up[r()*up.length|0]).join('')+Array.from({length:1+r()*3|0},()=>dn[r()*dn.length|0]).join('')).join('')}],
  ['spaced',L('Cách chữ','Spaced'),s=>[...s].join(' ')]];
 const FR=['꧁ ꧂','꧁༺ ༻꧂','★彡 彡★','亗 亗','『 』','【 】','〖 〗','༺ ༻','𓆩 𓆪','⫷ ⫸','✿ ✿','❀ ❀','♡ ♡','ღ ღ','☆ ☆','✧ ✧','⋆｡ ｡⋆','•´¯`•. .•´¯`•','×͜× ×͜×','ঔৣ☬ ☬ঔৣ','♛ ♛','☠ ☠','⚡ ⚡','▄︻デ ══━一','ᴳᵒᵈ亗 亗','『ᴾᴿᴼ』 ','✞ ✞','⊱ ⊰','◥ ◤','๖ۣۜ ๖ۣۜ','彡 彡','✦ ✦'].map(f=>f.split(' '));
 return {S,FR};
})();
const SYM=[
 ['Phổ biến','Popular','꧁ ꧂ 亗 ღ ★ ☆ 彡 ✿ ♡ ♥ ❤ ✞ ☬ ༒ ♛ ♚ ✪ ✧ ✦ ⚡ ☠ 『 』 【 】 ツ ᴳᵒᵈ ×͜× ๖ۣۜ ঔৣ ҉ ⁀ ‿ ﹏ ✔ ✘ © ® ™ ⁂'],
 ['Trái tim','Hearts','♥ ♡ ❤ ❥ ❣ ❦ ❧ ☙ ღ ɞ ʚ ϟ ❤️ 💕 💖 💗 💓 💞 💘 💝 💜 💙 💚 💛 🧡 🖤 🤍 ❣️ ʚ♡ɞ ♥️'],
 ['Ngôi sao','Stars','★ ☆ ✦ ✧ ✩ ✪ ✫ ✬ ✭ ✮ ✯ ✰ ⋆ ✶ ✷ ✸ ✹ ✺ ✵ ✴ ✳ ✲ ✱ ❂ ❉ ❊ ❋ ❇ ❈ ⁂ ⍟ ⚝ ✡ ☼ ☀ ☾ ☽ ✨ 🌟 ⭐'],
 ['Hoa lá','Flowers','✿ ❀ ❁ ✾ ❃ ✽ ❋ ⚘ ❦ ❧ ☘ ♣ ♧ ✤ ✥ ❖ 🌸 🌺 🌼 🌷 🌹 🍀 🌿 🍃 🍁'],
 ['Nơ & dễ thương','Bows & cute','🎀 ୨୧ ୨♡୧ ୨ৎ ⋈ ʚɞ ʚ♡ɞ 𓆩♡𓆪 ꒰♡꒱ ꒰ঌ ໒꒱ ᰔ ⑅ ₊˚⊹ ˚ʚ♡ɞ˚ ૮₍˶•⤙•˶₎ა 𓆩 𓆪 🐰 🐻 🍓 ☁'],
 ['Vương miện','Crowns & badges','♔ ♕ ♖ ♗ ♘ ♙ ♚ ♛ ♜ ♝ ♞ ♟ ☬ ✞ ✟ ✠ ☩ † ‡ ⚜ ☠ ☢ ☣ ⚔ ♆ ☯ ☮ ✡ ☪ ⚓ ⚖ ⚚ ⚛ 👑'],
 ['Khung & ngoặc','Brackets','『 』 「 」 【 】 〖 〗 〔 〕 《 》 〈 〉 ⟦ ⟧ ⦅ ⦆ ꧁ ꧂ ༺ ༻ ⫷ ⫸ ⊱ ⊰ ❮ ❯ ❰ ❱ « » ‹ › ⦃ ⦄ ⌈ ⌋ ╰ ╯ ╭ ╮'],
 ['Mũi tên','Arrows','← → ↑ ↓ ↔ ↕ ↖ ↗ ↘ ↙ ⇐ ⇒ ⇑ ⇓ ⇔ ⇄ ⇆ ⇋ ⇌ ➔ ➜ ➝ ➞ ➟ ➠ ➡ ➢ ➣ ➤ ➥ ➦ ↩ ↪ ↺ ↻ ⟵ ⟶ ⟷ ⬅ ⬆ ⬇ ⤴ ⤵ ▶ ◀ ▲ ▼ ➩ ➫ ➬ ➭ ➮ ➯ ➱'],
 ['Hình khối','Shapes','■ □ ▢ ▣ ▤ ▥ ▦ ▧ ▨ ▩ ▪ ▫ ▬ ▭ ▮ ▯ ▰ ▱ ▲ △ ▴ ▵ ▼ ▽ ◆ ◇ ◈ ○ ◎ ● ◐ ◑ ◒ ◓ ◔ ◕ ◖ ◗ ◢ ◣ ◤ ◥ ◉ ◊ ⬛ ⬜ ⬤ ◯ ⌂'],
 ['Âm nhạc & thời tiết','Music & weather','♩ ♪ ♫ ♬ ♭ ♮ ♯ 𝄞 𝄢 ☀ ☁ ☂ ☃ ☄ ⛅ ⛈ ❄ ❅ ❆ ☔ ⚡ ☾ ☽ ☼ ♨ ⛄ 🌈'],
 ['Toán học','Maths','± × ÷ = ≠ ≈ ≡ ≤ ≥ < > ∞ √ ∛ ∑ ∏ ∫ ∂ ∆ ∇ π µ ° ‰ ∈ ∉ ∩ ∪ ⊂ ⊃ ⊆ ⊇ ∀ ∃ ∅ ¬ ∧ ∨ ∴ ∵ ∠ ⊥ ∥ ½ ⅓ ⅔ ¼ ¾ ⅛ ¹ ² ³ ⁴ ⁿ ₀ ₁ ₂ ₃'],
 ['Tiền tệ','Currency','₫ $ € £ ¥ ¢ ₩ ₹ ₽ ₺ ₿ ฿ ₱ ₴ ₦ ₪ ₭ ₮ ₲ ₵ ₸ ¤'],
 ['Ký hiệu','Signs','© ® ™ ℠ ℗ § ¶ • · … № ℃ ℉ ✓ ✔ ✗ ✘ ☐ ☑ ☒ ☎ ☏ ✉ ✂ ✎ ✏ ✐ ⌘ ⌚ ⌛ ⏰ ⚠ ♻ ⚐ ⚑ ♀ ♂ ⚢ ⚣ ⚤ ☺ ☻ ☹ ✌ ☝ ✍ ♠ ♤ ♦ ♢ ♣ ♧'],
 ['Chữ cái lạ','Letters','ä ö ü ß æ œ ø å ç ñ é è ê ë á à â ã ā ă ą ć č ď đ ę ě ğ ı ł ń ň ő ř ś š ş ţ ť ů ű ź ž ż Ω α β γ δ ε θ λ μ σ φ ψ ω ʎ ɐ ǝ ɹ ʇ'],
 ['Biểu cảm chữ','Kaomoji','(｡♥‿♥｡)|(◕‿◕)|ʕ•ᴥ•ʔ|(╯°□°)╯︵ ┻━┻|¯\\_(ツ)_/¯|(ノ◕ヮ◕)ノ*:･ﾟ✧|( ͡° ͜ʖ ͡°)|(っ◔◡◔)っ ♥|ᕦ(ò_óˇ)ᕤ|(•‿•)|ಠ_ಠ|(¬‿¬)|ヽ(•‿•)ノ|٩(◕‿◕)۶|(✿◠‿◠)|(＾▽＾)|(≧◡≦)|(T_T)|(>_<)|(´｡• ᵕ •｡`)|(˘︶˘).｡*♡|(ง •̀_•́)ง|(=^･ω･^=)|(•_•)|(◠‿◠✿)','|'],
 ['Đường kẻ','Dividers','━━━━━━━━━━|════════════|─── ⋆⋅☆⋅⋆ ───|✦•┈๑⋅⋯ ⋯⋅๑┈•✦|･ﾟ✧*:･ﾟ✧*:･ﾟ✧|•°•°•°•°•°•|❀•°•═══•°•❀|·˚ ༘ ₊· ͟͟͞͞➳❥|▬▬▬▬▬▬▬▬|◦•●◉✿◉●•◦|╰┈➤|⊹ ࣪ ˖','|']];
tool('ki-tu-dac-biet','special-characters','calc',L('Kí tự đặc biệt','Special characters & fancy text'),L('Tạo tên kí tự đặc biệt đẹp cho FF, Play Together, TikTok, Facebook: 35 kiểu chữ, chữ nhỏ, kí tự ẩn, trái tim, cái nơ. Bấm là sao chép.','Turn your name into 30+ fancy fonts for games, Facebook and TikTok, add decorative frames and copy from a big symbol library.'),'ki tu dac biet ky tu dac biet font chu instagram tao font zalgo chu lon nguoc ten game dep chu kieu font chu dep fancy text special characters symbols lien quan free fire ff play together facebook tiktok chu nho ki tu an tang hinh trai tim cai no',
`<label for="n">${L('Nhập tên hoặc chữ bạn muốn','Type a name or any text')}</label><input id="n" type="text" maxlength="60" value="${L('Tiệm Công Cụ','TiemTool')}" autocomplete="off"><p class="note">${L('Bấm vào một dòng để sao chép, ☆ để lưu kiểu yêu thích, PNG để tải chữ thành ảnh. Số bên phải là số kí tự, hữu ích khi game giới hạn độ dài tên.','Click a row to copy it, ☆ to save a favourite, PNG to download it as an image. The number on the right is the character count, handy when a game limits name length.')}</p>
<div class="recent-c" id="rc"></div>
<div class="tabs" role="tablist"><button class="on" data-t="f" role="tab" aria-selected="true">${L('Chữ kiểu','Fancy fonts')}</button><button data-t="k" role="tab" aria-selected="false">${L('Tên có khung','Decorated names')}</button><button data-t="s" role="tab" aria-selected="false">${L('Kho kí tự','Symbol library')}</button></div>
<div data-p="f"><div class="pngo"><span>${L('Ảnh PNG nền trong suốt:','Transparent PNG:')}</span><label for="pc">${L('Màu chữ','Colour')}</label><input id="pc" type="color" value="#111318"><label for="ps">${L('Cỡ chữ','Size')}</label><select id="ps"><option value="48">48</option><option value="72" selected>72</option><option value="120">120</option></select></div><div class="fx" id="fo"></div></div>
<div data-p="k" hidden><div class="row" style="margin-top:14px"><div><label for="fs">${L('Kiểu chữ dùng trong khung','Font inside the frame')}</label><select id="fs"><option value="-1">${L('Ngẫu nhiên','Random')}</option><option value="-2">${L('Giữ nguyên chữ','Plain text')}</option>${FX.S.map((s,i)=>`<option value="${i}">${s[1]}</option>`).join('')}</select></div><button class="pri" id="rd" style="flex:0 0 auto">🎲 ${L('Tạo kiểu khác','Shuffle')}</button></div><div class="fx" id="ko"></div></div>
<div data-p="s" hidden><label for="j" style="margin-top:14px">${L('Ghép kí tự đã chọn','Your picks')}</label><div class="row"><input id="j" type="text" placeholder="${L('Bấm kí tự để thêm vào đây','Click a symbol to add it here')}"><button class="pri" id="jc" style="flex:0 0 auto">${L('Sao chép','Copy')}</button><button id="iv" style="flex:0 0 auto" title="${L('Kí tự tàng hình U+3164, dùng đặt tên trống trong game','Invisible character U+3164 for blank game names')}">${L('Kí tự tàng hình','Invisible character')}</button></div><div class="chips sc" id="sc">${SYM.map((c,i)=>`<button data-c="${i}" class="${i?'':'on'}">${L(c[0],c[1])}</button>`).join('')}</div><div class="sym" id="so"></div></div>`,
el=>{const g=i=>el.querySelector(i),n=g('#n');
 const FAV='kt_fav',REC='kt_recent';
 const row=(s,lab,key)=>`<div class="fxr"><button class="fxc" data-v="${esc(s)}"><span>${esc(s)}</span><small>${lab?esc(lab)+' | ':''}${[...s].length}</small></button>${key?`<button class="ic-b fav${store.get(FAV,[]).includes(key)?' on':''}" data-k="${key}" aria-label="${L('Thêm vào yêu thích','Add to favourites')}" title="${L('Yêu thích','Favourite')}">${store.get(FAV,[]).includes(key)?'★':'☆'}</button>`:''}<button class="ic-b png" data-v="${esc(s)}" title="${L('Tải ảnh PNG nền trong suốt','Download as transparent PNG')}">PNG</button></div>`;
 const val=()=>n.value.trim()||L('Tiệm Công Cụ','TiemTool');
 const fonts=()=>{const v=val(),fav=store.get(FAV,[]),fs=FX.S.filter(x=>fav.includes(x[0]));g('#fo').innerHTML=(fs.length?`<h3 class="h3">★ ${L('Kiểu yêu thích','Favourites')}</h3>${fs.map(([k,lab,f])=>row(f(v),lab,k)).join('')}<h3 class="h3">${L('Tất cả kiểu chữ','All styles')}</h3>`:'')+FX.S.map(([k,lab,f])=>row(f(v),lab,k)).join('')};
 const deco=()=>{const v=val(),k=+g('#fs').value,pick=a=>a[Math.random()*a.length|0];const fr=[...FX.FR].sort(()=>Math.random()-.5).slice(0,14);g('#ko').innerHTML=fr.map(([a,b])=>{const st=k==-2?null:k==-1?pick(FX.S):FX.S[k],t=st?st[2](v):v;return row(a+t+(b||''),st?st[1]:'')}).join('')};
 const recent=()=>{const r=store.get(REC,[]);g('#rc').innerHTML=r.length?`<b>${L('Vừa sao chép','Recently copied')}</b>${r.map(x=>`<button class="fxc" data-v="${esc(x)}">${esc(x)}</button>`).join('')}`:''};
 const take=v=>{copy(v);store.set(REC,[v,...store.get(REC,[]).filter(x=>x!=v)].slice(0,6));recent()};
 const png=v=>{const c=document.createElement('canvas'),x=c.getContext('2d'),sz=+g('#ps').value,font=`${sz}px system-ui,"Segoe UI Symbol","Noto Sans Symbols 2","Noto Sans Math","Apple Symbols",sans-serif`;x.font=font;const m=x.measureText(v),pad=sz*.4,up=Math.max(m.actualBoundingBoxAscent||sz,sz*.9),dn=Math.max(m.actualBoundingBoxDescent||0,sz*.25);c.width=Math.ceil(m.width+pad*2);c.height=Math.ceil(up+dn+pad*2);x.font=font;x.fillStyle=g('#pc').value;x.textBaseline='alphabetic';x.fillText(v,pad,pad+up);c.toBlob(b=>{dl(b,'tiemtool-'+(noAccent(val()).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'text')+'.png');toast(L('Đã tải ảnh PNG','PNG downloaded'))},'image/png')};
 const syms=i=>{const [,,s,sep]=SYM[i];g('#so').className='sym'+(sep?' wide':'');g('#so').innerHTML=s.split(sep||' ').map(x=>`<button aria-label="${esc(x)}">${esc(x)}</button>`).join('')};
 n.oninput=()=>{fonts();deco()};g('#fs').onchange=deco;g('#rd').onclick=deco;
 el.querySelector('.tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;el.querySelectorAll('.tabs button').forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-selected',x==b)});el.querySelectorAll('[data-p]').forEach(p=>p.hidden=p.dataset.p!=b.dataset.t)};
 g('#sc').onclick=e=>{const b=e.target.closest('button');if(!b)return;g('#sc').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b));syms(+b.dataset.c)};
 el.addEventListener('click',e=>{const r=e.target.closest('.fxc');if(r){take(r.dataset.v);return}const p=e.target.closest('.png');if(p){png(p.dataset.v);return}const f=e.target.closest('.fav');if(f){const k=f.dataset.k,fav=store.get(FAV,[]);store.set(FAV,fav.includes(k)?fav.filter(x=>x!=k):[...fav,k]);fonts();return}const b=e.target.closest('.sym button');if(b){g('#j').value+=b.textContent;copy(b.textContent)}});
 g('#jc').onclick=()=>copy(g('#j').value);g('#iv').onclick=()=>{g('#j').value+='\u3164';copy('\u3164')};
 fonts();deco();syms(0);recent()},
[L('Nhập tên hoặc chữ bạn muốn trang trí, tiếng Việt có dấu vẫn dùng được.','Type the name or text you want to decorate.'),L('Xem hơn 30 kiểu chữ ở thẻ Chữ kiểu, hoặc thẻ Tên có khung để có tên game kèm kí hiệu.','Browse 30+ fonts in Fancy fonts, or Decorated names for names with frames.'),L('Bấm vào một dòng là sao chép ngay, rồi dán vào game, Facebook hay TikTok.','Click a row to copy it, then paste it into your game or profile.'),L('Thẻ Kho kí tự có trái tim, ngôi sao, mũi tên, vương miện… và kí tự tàng hình.','The Symbol library has hearts, stars, arrows, crowns and an invisible character.')]);

/* ----- web & seo ----- */
tool('xem-truoc-open-graph','open-graph-preview','web',L('Xem trước Open Graph','Open Graph preview'),L('Soạn tiêu đề, mô tả và ảnh chia sẻ, xem trước khi đăng lên mạng xã hội và lấy mã thẻ meta.','Write the title, description and share image, preview the social card and copy the meta tags.'),'open graph og preview meta share social card chia se',
`<div class="row"><div><label for="ti">${L('Tiêu đề','Title')}</label><input id="ti" type="text" value="${L('Tiệm Công Cụ: công cụ web miễn phí','TiemTool: free web tools')}"></div><div><label for="u">${L('Địa chỉ trang','Page URL')}</label><input id="u" type="url" value="https://example.com/${L('cong-cu','tools')}"></div></div><div style="margin-top:12px"><label for="d">${L('Mô tả','Description')}</label><textarea id="d" style="min-height:80px">${L('Đếm từ, tạo mật khẩu, mã QR và hơn chục công cụ khác, chạy ngay trên trình duyệt.','Word counter, password generator, QR codes and more, right in your browser.')}</textarea></div><div style="margin-top:12px"><label for="im">${L('Ảnh chia sẻ (tỉ lệ khuyến nghị 1200×630)','Share image (1200×630 recommended)')}</label><input id="im" type="file" accept="image/*"></div><div class="og" id="pv"></div><p class="note" id="len"></p><label style="margin-top:16px">${L('Mã thẻ meta','Meta tags')}</label><div class="out" id="o"></div><div class="btns"><button class="pri" id="c">${L('Sao chép mã','Copy code')}</button></div>`,
el=>{let img='';const g=id=>el.querySelector(id);const f=()=>{const ti=g('#ti').value,d=g('#d').value,u=g('#u').value;let host='';try{host=new URL(u).hostname}catch(e){}g('#pv').innerHTML=`<div class="img" style="${img?`background-image:url(${img})`:''}">${img?'':L('Chưa có ảnh','No image yet')}</div><div class="tx"><small>${esc(host)}</small><b>${esc(ti)}</b><p>${esc(d)}</p></div>`;g('#len').textContent=L(`Tiêu đề ${ti.length}/60 ký tự, mô tả ${d.length}/160 ký tự.`,`Title ${ti.length}/60 characters, description ${d.length}/160 characters.`);g('#o').textContent=`<meta property="og:type" content="website">\n<meta property="og:url" content="${esc(u)}">\n<meta property="og:title" content="${esc(ti)}">\n<meta property="og:description" content="${esc(d)}">\n<meta property="og:image" content="${esc(u.replace(/\/$/,''))}/og-image.jpg">\n<meta name="twitter:card" content="summary_large_image">`};el.oninput=f;g('#im').onchange=e=>{const fl=e.target.files[0];if(fl){const r=new FileReader();r.onload=()=>{img=r.result;f()};r.readAsDataURL(fl)}};g('#c').onclick=()=>copy(g('#o').textContent);f()},
[L('Nhập tiêu đề, mô tả và địa chỉ trang.','Enter the title, description and page URL.'),L('Chọn ảnh để xem thẻ chia sẻ trông thế nào.','Pick an image to see the share card.'),L('Sao chép mã và dán vào phần head của trang.','Copy the code into your page head.')]);

tool('kiem-tra-the-meta','meta-tags-checker','web',L('Kiểm tra thẻ meta','Meta tags checker'),L('Dán mã nguồn HTML của trang để liệt kê title, description, Open Graph, canonical và cảnh báo thẻ thiếu.','Paste a page’s HTML source to list its title, description, Open Graph and canonical tags and flag what is missing.'),'metatags checker seo meta tag kiem tra',
`<label for="h">${L('Mã nguồn HTML (mở trang, bấm Ctrl+U rồi sao chép)','HTML source (open the page, press Ctrl+U and copy)')}</label><textarea id="h" class="code"><html><head><title>${L('Trang ví dụ','Example page')}</title><meta name="description" content="${L('Mô tả ngắn của trang','A short description of the page')}"><meta property="og:title" content="${L('Trang ví dụ','Example page')}"><link rel="canonical" href="https://example.com/"></head><body><h1>${L('Xin chào','Hello')}</h1></body></html></textarea><div class="btns"><button class="pri" id="r">${L('Kiểm tra','Check')}</button></div><div id="o"></div>`,
el=>{const run=()=>{const d=new DOMParser().parseFromString(el.querySelector('#h').value,'text/html');const m=n=>d.querySelector(`meta[name="${n}"],meta[property="${n}"]`)?.getAttribute('content');const rows=[['title',d.title],['description',m('description')],['canonical',d.querySelector('link[rel=canonical]')?.getAttribute('href')],['robots',m('robots')],['viewport',m('viewport')],['og:title',m('og:title')],['og:description',m('og:description')],['og:image',m('og:image')],['twitter:card',m('twitter:card')],['h1',[...d.querySelectorAll('h1')].map(x=>x.textContent.trim()).join(' | ')],['lang',d.documentElement.getAttribute('lang')]];const ok=L('Ổn','OK');const tip=(k,v)=>!v?L('Thiếu','Missing'):k=='title'&&v.length>60?L('Dài hơn 60 ký tự','Over 60 characters'):k=='description'&&v.length>160?L('Dài hơn 160 ký tự','Over 160 characters'):ok;el.querySelector('#o').innerHTML=`<div class="kv">${rows.map(([k,v])=>{const t=tip(k,v);return`<b>${k}</b><code>${esc(v||'—')}</code><span style="color:${t==ok?'var(--good)':'var(--bad)'};font-weight:700">${t}</span>`}).join('')}</div>`};el.querySelector('#r').onclick=run;run()},
[L('Mở trang cần kiểm tra, xem mã nguồn và sao chép toàn bộ.','Open the page, view its source and copy all of it.'),L('Dán vào ô rồi bấm Kiểm tra.','Paste it here and press Check.'),L('Sửa những thẻ được đánh dấu Thiếu hoặc quá dài.','Fix tags marked missing or too long.')]);

const STOP=new Set('và của là có cho các những được một trong với không này để thì đã khi người như cũng từ đến ra vào lại nên mà bạn tôi chúng the a an and or of to in is are for on with it that this be as by at from'.split(' '));
tool('mat-do-tu-khoa','keyword-density','web',L('Mật độ từ khóa','Keyword density checker'),L('Phân tích tần suất từ và cụm hai từ trong bài viết để kiểm tra mật độ từ khóa.','Analyse how often words and two-word phrases appear to check keyword density.'),'keyword density seo tu khoa tan suat frequency',
`<label for="t">${L('Nội dung bài viết','Article text')}</label><textarea id="t">${L('Công cụ web miễn phí giúp bạn tiết kiệm thời gian. Công cụ đếm từ, công cụ tạo mật khẩu và công cụ mã QR là những công cụ được dùng nhiều nhất. Tất cả công cụ web đều chạy trên trình duyệt.','Free web tools save you time. The word counter tool, the password tool and the QR code tool are the most used tools. All web tools run in the browser.')}</textarea><div class="check"><label><input type="checkbox" id="sw" checked> ${L('Bỏ qua từ phổ biến','Ignore common words')}</label><label><input type="checkbox" id="bi"> ${L('Cụm hai từ','Two-word phrases')}</label></div><div id="o"></div>`,
el=>{const f=()=>{let w=words(el.querySelector('#t').value.toLocaleLowerCase(LANG));const total=w.length;if(el.querySelector('#bi').checked)w=w.slice(1).map((x,i)=>w[i]+' '+x);if(el.querySelector('#sw').checked)w=w.filter(x=>!x.split(' ').every(y=>STOP.has(y)));const c={};w.forEach(x=>c[x]=(c[x]||0)+1);const top=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,15);const mx=top[0]?.[1]||1;el.querySelector('#o').innerHTML=`<p class="note">${L('Tổng','Total')} ${total} ${L('từ','words')}.</p><div class="bars">${top.map(([k,n])=>`<div><span>${esc(k)}</span><i style="width:${n/mx*100}%"></i><span>${n} | ${(n/Math.max(1,total)*100).toFixed(1)}%</span></div>`).join('')}</div>`};el.oninput=f;el.onchange=f;f()},
[L('Dán nội dung bài viết.','Paste your article.'),L('Xem các từ xuất hiện nhiều nhất và tỉ lệ phần trăm.','See the most frequent words and their share.'),L('Mật độ từ khóa chính thường nên ở khoảng 1–3%.','A main keyword usually sits around 1–3%.')]);

tool('html-sang-van-ban','html-to-text','web',L('HTML sang văn bản thuần','HTML to plain text'),L('Bỏ toàn bộ thẻ HTML, script và style, giữ lại phần chữ đọc được.','Strip all HTML tags, scripts and styles and keep the readable text.'),'webpage to plain text strip html tags',
`<label for="h">${L('Mã HTML','HTML code')}</label><textarea id="h" class="code"><h1>${L('Tiêu đề','Heading')}</h1><p>${L('Đoạn văn có <b>chữ đậm</b> và <a href="#">liên kết</a>.','A paragraph with <b>bold text</b> and a <a href="#">link</a>.')}</p>&lt;script&gt;console.log('x')&lt;/script&gt;<ul><li>${L('Mục một','Item one')}</li><li>${L('Mục hai','Item two')}</li></ul></textarea><div class="btns"><button class="pri" id="r">${L('Chuyển đổi','Convert')}</button><button id="c">${L('Sao chép kết quả','Copy result')}</button></div><div class="out prose" id="o"></div>`,
el=>{const o=el.querySelector('#o');const run=()=>{const d=new DOMParser().parseFromString(el.querySelector('#h').value,'text/html');d.querySelectorAll('script,style,noscript').forEach(x=>x.remove());d.querySelectorAll('br').forEach(x=>x.replaceWith('\n'));d.querySelectorAll('p,div,li,h1,h2,h3,h4,h5,h6,tr,section,article').forEach(x=>x.append('\n'));o.textContent=d.body.textContent.replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n\n').trim()};el.querySelector('#r').onclick=run;el.querySelector('#c').onclick=()=>copy(o.textContent);run()},
[L('Dán mã HTML.','Paste HTML.'),L('Bấm Chuyển đổi.','Press Convert.'),L('Sao chép phần chữ đã làm sạch.','Copy the clean text.')]);

tool('tao-slug','slug-generator','web',L('Tạo slug','Slug generator'),L('Chuyển tiêu đề tiếng Việt có dấu thành đường dẫn thân thiện như tieu-de-bai-viet.','Turn any title, including Vietnamese with accents, into a clean URL slug like my-post-title.'),'slug url seo friendly duong dan permalink',
`<label for="t">${L('Tiêu đề','Title')}</label><input id="t" type="text" value="${L('Hướng dẫn tạo website bán hàng năm 2026!','How to build an online store in 2026!')}"><div class="check"><label><input type="radio" name="sep" value="-" checked> ${L('Dấu gạch ngang','Hyphen')}</label><label><input type="radio" name="sep" value="_"> ${L('Gạch dưới','Underscore')}</label></div><div class="out" id="o"></div><div class="btns"><button class="pri" id="c">${L('Sao chép','Copy')}</button></div>`,
el=>{const o=el.querySelector('#o');const f=()=>{const s=el.querySelector('[name=sep]:checked').value;o.textContent=noAccent(el.querySelector('#t').value).toLowerCase().replace(/[^a-z0-9]+/g,s).replace(new RegExp(`^\\${s}+|\\${s}+$`,'g'),'')};el.oninput=f;el.onchange=f;el.querySelector('#c').onclick=()=>copy(o.textContent);f()},
[L('Gõ tiêu đề.','Type a title.'),L('Chọn ký tự nối.','Pick a separator.'),L('Sao chép slug.','Copy the slug.')]);

tool('ma-hoa-url','url-encode-decode','web',L('Mã hóa và giải mã URL','URL encode and decode'),L('Mã hóa ký tự đặc biệt trong URL hoặc giải mã chuỗi %XX về dạng đọc được.','Percent-encode special characters in a URL or decode %XX strings back to readable text.'),'url encode decode percent',
`<label for="t">${L('Đầu vào','Input')}</label><textarea id="t" class="code" style="min-height:110px">https://example.com/tìm kiếm?q=công cụ&page=1</textarea><div class="btns"><button class="pri" id="e">${L('Mã hóa','Encode')}</button><button id="d">${L('Giải mã','Decode')}</button><button id="c">${L('Sao chép kết quả','Copy result')}</button></div><div class="out" id="o"></div>`,
el=>{const o=el.querySelector('#o'),t=el.querySelector('#t');el.querySelector('#e').onclick=()=>o.textContent=encodeURIComponent(t.value);el.querySelector('#d').onclick=()=>{try{o.textContent=decodeURIComponent(t.value.replace(/\+/g,' '))}catch(e){o.textContent=L('Chuỗi không hợp lệ để giải mã.','This string cannot be decoded.')}};el.querySelector('#c').onclick=()=>copy(o.textContent);el.querySelector('#e').click()},
[L('Dán chuỗi.','Paste a string.'),L('Bấm Mã hóa hoặc Giải mã.','Press Encode or Decode.')]);

/* ----- developer ----- */
function md5(s){const k=[],r=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];for(let i=0;i<64;i++)k[i]=Math.floor(Math.abs(Math.sin(i+1))*2**32)>>>0;const m=new TextEncoder().encode(s),l=m.length,n=(((l+8)>>6)+1)*16,w=new Uint32Array(n);for(let i=0;i<l;i++)w[i>>2]|=m[i]<<(i%4*8);w[l>>2]|=0x80<<(l%4*8);w[n-2]=(l*8)>>>0;w[n-1]=Math.floor(l/2**29);let a0=0x67452301,b0=0xefcdab89,c0=0x98badcfe,d0=0x10325476;for(let j=0;j<n;j+=16){let a=a0,b=b0,c=c0,d=d0;for(let i=0;i<64;i++){let f,g;if(i<16){f=(b&c)|(~b&d);g=i}else if(i<32){f=(d&b)|(~d&c);g=(5*i+1)%16}else if(i<48){f=b^c^d;g=(3*i+5)%16}else{f=c^(b|~d);g=(7*i)%16}const t=d;d=c;c=b;const x=(a+f+k[i]+w[j+g])|0;b=(b+((x<<r[i])|(x>>>(32-r[i]))))|0;a=t}a0=(a0+a)|0;b0=(b0+b)|0;c0=(c0+c)|0;d0=(d0+d)|0}return[a0,b0,c0,d0].map(v=>{let h='';for(let i=0;i<4;i++)h+=((v>>>(i*8))&255).toString(16).padStart(2,'0');return h}).join('')}
tool('tao-ma-bam','hash-generator','dev',L('Tạo mã băm MD5, SHA','MD5 & SHA hash generator'),L('Tạo mã băm MD5, SHA-1, SHA-256 và SHA-512 từ văn bản.','Generate MD5, SHA-1, SHA-256 and SHA-512 hashes from text.'),'md5 sha1 sha256 sha512 hash generator ma bam checksum',
`<label for="t">${L('Văn bản','Text')}</label><textarea id="t" style="min-height:110px">${BRAND}</textarea><div class="check"><label><input type="checkbox" id="up"> ${L('Chữ hoa','Uppercase')}</label></div><div class="kv" id="o"></div>`,
el=>{const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');const f=async()=>{const v=el.querySelector('#t').value,up=el.querySelector('#up').checked;const r=[['MD5',md5(v)]];for(const a of['SHA-1','SHA-256','SHA-512']){try{r.push([a,hex(await crypto.subtle.digest(a,new TextEncoder().encode(v)))])}catch(e){r.push([a,L('Trình duyệt không hỗ trợ','Not supported in this browser')])}}el.querySelector('#o').innerHTML=r.map(([a,h])=>{h=up?h.toUpperCase():h;return`<b>${a}</b><code>${h}</code><button data-h="${h}">${L('Sao chép','Copy')}</button>`}).join('')};el.oninput=f;el.onchange=f;el.querySelector('#o').onclick=e=>{if(e.target.dataset.h)copy(e.target.dataset.h)};f()},
[L('Gõ văn bản.','Type your text.'),L('Mã băm cập nhật ngay.','Hashes update instantly.'),L('Bấm Sao chép cạnh loại mã cần dùng.','Press Copy next to the one you need.')]);

tool('tao-mat-khau','password-generator','dev',L('Tạo mật khẩu','Password generator'),L('Tạo mật khẩu ngẫu nhiên mạnh bằng bộ sinh số ngẫu nhiên an toàn của trình duyệt.','Generate strong random passwords with your browser’s secure random number generator.'),'password generator mat khau random strong',
`<div class="out" id="o" style="font-size:22px;text-align:center;padding:20px"></div><div id="st" class="note" style="text-align:center"></div><div class="row" style="margin-top:12px"><div><label for="n">${L('Độ dài','Length')}: <span id="nv">16</span></label><input id="n" type="range" min="6" max="64" value="16" style="width:100%"></div><div><label for="k">${L('Số lượng','How many')}</label><input id="k" type="number" value="1" min="1" max="20"></div></div><div class="check"><label><input type="checkbox" id="A" checked> A–Z</label><label><input type="checkbox" id="a" checked> a–z</label><label><input type="checkbox" id="d" checked> 0–9</label><label><input type="checkbox" id="s" checked> ${L('Ký hiệu','Symbols')}</label><label><input type="checkbox" id="x"> ${L('Bỏ ký tự dễ nhầm (O0Il1)','Avoid look-alikes (O0Il1)')}</label></div><div class="btns"><button class="pri" id="g">${L('Tạo lại','Regenerate')}</button><button id="c">${L('Sao chép','Copy')}</button></div>`,
el=>{const g=i=>el.querySelector(i),o=g('#o');const f=()=>{let cs='';if(g('#A').checked)cs+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';if(g('#a').checked)cs+='abcdefghijklmnopqrstuvwxyz';if(g('#d').checked)cs+='0123456789';if(g('#s').checked)cs+='!@#$%^&*()-_=+[]{};:,.?';if(g('#x').checked)cs=cs.replace(/[O0Il1]/g,'');if(!cs){o.textContent=L('Chọn ít nhất một nhóm ký tự','Pick at least one character set');return}const n=+g('#n').value;g('#nv').textContent=n;const k=Math.min(20,Math.max(1,+g('#k').value||1));const one=()=>{const r=new Uint32Array(n);crypto.getRandomValues(r);return[...r].map(x=>cs[x%cs.length]).join('')};o.textContent=Array.from({length:k},one).join('\n');const bits=Math.round(n*Math.log2(cs.length));g('#st').textContent=L(`Độ mạnh khoảng ${bits} bit: ${bits<50?'yếu':bits<80?'khá':'rất mạnh'}.`,`About ${bits} bits of strength: ${bits<50?'weak':bits<80?'good':'very strong'}.`)};el.oninput=f;el.onchange=f;g('#g').onclick=f;g('#c').onclick=()=>copy(o.textContent);f()},
[L('Chọn độ dài và nhóm ký tự.','Pick a length and character sets.'),L('Bấm Tạo lại cho tới khi ưng.','Regenerate until you like it.'),L('Sao chép và lưu vào trình quản lý mật khẩu.','Copy it into your password manager.')]);

tool('base64','base64','dev',L('Mã hóa Base64','Base64 encode and decode'),L('Chuyển văn bản (hỗ trợ tiếng Việt) hoặc tệp sang Base64 và giải mã ngược lại.','Encode text (full Unicode) or files to Base64 and decode it back.'),'base64 encode decode',
`<label for="t">${L('Đầu vào','Input')}</label><textarea id="t" class="code" style="min-height:110px">${L('Xin chào Việt Nam','Hello, Việt Nam')}</textarea><div class="btns"><button class="pri" id="e">${L('Mã hóa','Encode')}</button><button id="d">${L('Giải mã','Decode')}</button><button id="c">${L('Sao chép kết quả','Copy result')}</button><label class="btn up">${L('Chọn tệp','Choose file')}<input type="file" id="fl" hidden></label></div><div class="out" id="o"></div>`,
el=>{const o=el.querySelector('#o'),t=el.querySelector('#t');const enc=s=>{let b='';new TextEncoder().encode(s).forEach(x=>b+=String.fromCharCode(x));return btoa(b)};el.querySelector('#e').onclick=()=>o.textContent=enc(t.value);el.querySelector('#d').onclick=()=>{try{o.textContent=new TextDecoder().decode(Uint8Array.from(atob(t.value.trim()),c=>c.charCodeAt(0)))}catch(e){o.textContent=L('Chuỗi Base64 không hợp lệ.','Invalid Base64 string.')}};el.querySelector('#fl').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>o.textContent=r.result;r.readAsDataURL(f)};el.querySelector('#c').onclick=()=>copy(o.textContent);el.querySelector('#e').click()},
[L('Dán văn bản hoặc chọn tệp.','Paste text or choose a file.'),L('Bấm Mã hóa hoặc Giải mã.','Press Encode or Decode.')]);

tool('dinh-dang-json','json-formatter','dev',L('Định dạng JSON','JSON formatter'),L('Làm đẹp, thu gọn và kiểm tra lỗi cú pháp JSON.','Beautify, minify and validate JSON.'),'json formatter beautify minify validator',
`<label for="t">JSON</label><textarea id="t" class="code">{"name":"${BRAND}","tools":["word-counter","password-generator"],"free":true}</textarea><div class="row" style="margin-top:12px"><div style="flex:0 1 180px"><label for="ind">${L('Thụt lề','Indent')}</label><select id="ind"><option value="2">${L('2 dấu cách','2 spaces')}</option><option value="4">${L('4 dấu cách','4 spaces')}</option><option value="t">Tab</option></select></div></div><div class="btns"><button class="pri" id="b">${L('Làm đẹp','Beautify')}</button><button id="m">${L('Thu gọn','Minify')}</button><button id="c">${L('Sao chép','Copy')}</button></div><div class="out" id="o"></div>`,
el=>{const o=el.querySelector('#o'),t=el.querySelector('#t');const run=min=>{try{const v=JSON.parse(t.value),i=el.querySelector('#ind').value;o.textContent=min?JSON.stringify(v):JSON.stringify(v,null,i=='t'?'\t':+i);o.style.color=''}catch(e){o.textContent=L('Lỗi: ','Error: ')+e.message;o.style.color='var(--bad)'}};el.querySelector('#b').onclick=()=>run(0);el.querySelector('#m').onclick=()=>run(1);el.querySelector('#c').onclick=()=>copy(o.textContent);run(0)},
[L('Dán JSON.','Paste JSON.'),L('Bấm Làm đẹp hoặc Thu gọn.','Press Beautify or Minify.'),L('Lỗi cú pháp sẽ hiện vị trí sai.','Syntax errors show where they are.')]);

tool('dau-thoi-gian','unix-timestamp','dev',L('Dấu thời gian Unix','Unix timestamp converter'),L('Xem dấu thời gian hiện tại và chuyển đổi qua lại giữa Unix timestamp và ngày giờ.','See the current timestamp and convert between Unix timestamps and dates.'),'timestamp unix epoch current time converter',
`<div class="stats"><div><b id="now" class="mono"></b><span>${L('Giây, tính từ 1/1/1970','Seconds since 1 Jan 1970')}</span></div><div><b id="nowd" style="font-size:20px"></b><span>${L('Giờ địa phương','Local time')}</span></div></div><div class="btns"><button id="cn">${L('Sao chép timestamp','Copy timestamp')}</button></div><div class="row" style="margin-top:20px"><div><label for="ts">${L('Timestamp sang ngày giờ','Timestamp to date')}</label><input id="ts" type="text" class="mono"></div><div><label for="dt">${L('Ngày giờ sang timestamp','Date to timestamp')}</label><input id="dt" type="datetime-local"></div></div><div class="kv" id="o"></div>`,
el=>{const g=i=>el.querySelector(i);let h;const tick=()=>{const d=new Date();g('#now').textContent=Math.floor(d/1000);g('#nowd').textContent=d.toLocaleString(NUM)};h=setInterval(tick,1000);tick();g('#ts').value=Math.floor(Date.now()/1000);const show=d=>{if(isNaN(d)){g('#o').innerHTML=`<b>${L('Lỗi','Error')}</b><code>${L('Giá trị không hợp lệ','Invalid value')}</code><span></span>`;return}g('#o').innerHTML=[[L('Giờ địa phương','Local time'),d.toLocaleString(NUM)],['UTC',d.toUTCString()],['ISO 8601',d.toISOString()],[L('Giây','Seconds'),Math.floor(d/1000)],[L('Mili giây','Milliseconds'),+d]].map(([a,b])=>`<b>${a}</b><code>${esc(b)}</code><span></span>`).join('')};g('#ts').oninput=()=>{let v=+g('#ts').value.trim();if(v<1e11)v*=1000;show(new Date(v))};g('#dt').oninput=()=>show(new Date(g('#dt').value));g('#cn').onclick=()=>copy(g('#now').textContent);g('#ts').oninput()},
[L('Xem timestamp hiện tại cập nhật từng giây.','Watch the current timestamp tick every second.'),L('Dán timestamp (giây hoặc mili giây) để đổi ra ngày giờ.','Paste a timestamp (seconds or milliseconds) to get the date.'),L('Hoặc chọn ngày giờ để lấy timestamp.','Or pick a date to get its timestamp.')]);

/* ----- calculators ----- */
tool('tao-ma-qr','qr-code-generator','calc',L('Tạo mã QR','QR code generator'),L('Tạo mã QR cho đường dẫn, văn bản, số điện thoại hoặc mạng Wi-Fi.','Make QR codes for links, text, phone numbers or Wi-Fi networks.'),'qr code generator ma qr wifi',
`<div class="row"><div style="flex:0 1 200px"><label for="ty">${L('Loại','Type')}</label><select id="ty"><option value="t">${L('Đường dẫn / văn bản','Link / text')}</option><option value="w">Wi-Fi</option><option value="p">${L('Số điện thoại','Phone number')}</option></select></div><div id="fs" style="flex:2 1 300px"></div></div><div class="row" style="margin-top:12px"><div style="flex:0 1 200px"><label for="ec">${L('Mức sửa lỗi','Error correction')}</label><select id="ec"><option>L</option><option selected>M</option><option>Q</option><option>H</option></select></div></div><div class="qr"><div class="box" id="o"></div><div><p class="note" id="info"></p><div class="btns"><button class="pri" id="png">${L('Tải PNG','Download PNG')}</button><button id="c">${L('Sao chép mã SVG','Copy SVG code')}</button></div></div></div>`,
el=>{const g=i=>el.querySelector(i);const F={t:`<label for="v">${L('Nội dung','Content')}</label><input id="v" type="text" value="https://tiemtool.com">`,p:`<label for="v">${L('Số điện thoại','Phone number')}</label><input id="v" type="text" value="0900000000">`,w:`<div class="row"><div><label for="v">${L('Tên mạng','Network name')}</label><input id="v" type="text" value="${L('NhaToi','MyHome')}"></div><div><label for="pw">${L('Mật khẩu','Password')}</label><input id="pw" type="text" value=""></div></div>`};let svg='';
 const f=async()=>{try{await load(V+'qrcode.js')}catch(e){g('#o').textContent=e.message;return}const ty=g('#ty').value,v=g('#v')?.value||'';const data=ty=='w'?`WIFI:T:WPA;S:${v};P:${g('#pw').value};;`:ty=='p'?'tel:'+v:v;try{const q=qrcode(0,g('#ec').value);q.addData(unescape(encodeURIComponent(data)));q.make();svg=q.createSvgTag({cellSize:8,margin:2,scalable:true});g('#o').innerHTML=svg;g('#info').textContent=L(`${q.getModuleCount()}×${q.getModuleCount()} ô, ${data.length} ký tự.`,`${q.getModuleCount()}×${q.getModuleCount()} modules, ${data.length} characters.`)}catch(e){g('#o').textContent=L('Nội dung quá dài.','Content is too long.')}};
 g('#ty').onchange=()=>{g('#fs').innerHTML=F[g('#ty').value];f()};el.oninput=f;g('#ec').onchange=f;g('#c').onclick=()=>copy(svg);
 g('#png').onclick=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1024,1024);x.drawImage(img,0,0,1024,1024);c.toBlob(b=>dl(b,'qr-code.png'))};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ','<svg width="1024" height="1024" '))};
 g('#ty').onchange()},
[L('Chọn loại mã.','Pick a type.'),L('Nhập nội dung, mã QR cập nhật ngay.','Type the content; the QR code updates instantly.'),L('Quét thử bằng điện thoại trước khi in.','Scan it with a phone before printing.')]);

tool('tinh-ti-le','proportion-calculator','calc',L('Tính tỉ lệ','Proportion calculator'),L('Quy tắc tam suất: A ứng với B thì C ứng với bao nhiêu? Kèm tỉ lệ khung hình ảnh và video.','Rule of three: if A is to B, what is C to? Also simplifies aspect ratios.'),'proportion calculator ti le tam suat aspect ratio rule of three',
`<div class="row"><div><label for="a">${L('Nếu A','If A')}</label><input id="a" type="number" value="1920"></div><div><label for="b">${L('ứng với B','is to B')}</label><input id="b" type="number" value="1080"></div><div><label for="c">${L('thì C','then C')}</label><input id="c" type="number" value="1280"></div></div><div class="stats"><div><b id="x"></b><span>${L('ứng với X = C × B ÷ A','is to X = C × B ÷ A')}</span></div><div><b id="r"></b><span>${L('tỉ lệ rút gọn A : B','simplified ratio A : B')}</span></div></div>`,
el=>{const g=i=>el.querySelector(i);const gcd=(a,b)=>b?gcd(b,a%b):a;const f=()=>{const a=+g('#a').value,b=+g('#b').value,c=+g('#c').value;g('#x').textContent=a?(+(c*b/a).toFixed(6)).toLocaleString(NUM):'—';const k=Number.isInteger(a)&&Number.isInteger(b)&&a&&b?gcd(Math.abs(a),Math.abs(b)):0;g('#r').textContent=k?`${a/k} : ${b/k}`:'—'};el.oninput=f;f()},
[L('Nhập ba giá trị A, B, C.','Enter A, B and C.'),L('Kết quả X hiện ngay.','X appears instantly.')]);

/* ----- percentages: typed questions ("30% của 8 triệu"), number words, worked steps ----- */
const PCT=(()=>{
 const U={k:1e3,nghin:1e3,ngan:1e3,thousand:1e3,tr:1e6,trieu:1e6,m:1e6,mil:1e6,million:1e6,ty:1e9,ti:1e9,b:1e9,bn:1e9,billion:1e9};
 const UN='nghin|ngan|thousand|trieu|tr|million|mil|billion|bn|ty|ti|k|m|b';
 const clean=s=>noAccent(String(s)).toLowerCase().replace(/[−–]/g,'-').replace(/\s+/g,' ').trim();
 // "200.000", "200,000", "1.5", "1,5": the page language decides the unclear cases
 const plain=t=>{const d=t.split('.').length-1,c=t.split(',').length-1,grp=EN?',':'.',dec=EN?'.':',';let g='';
  if(d&&c){g=t.lastIndexOf('.')>t.lastIndexOf(',')?',':'.';if(t.split(g==='.'?',':'.').length>2)return NaN}
  else if(d>1||c>1)g=d?'.':',';
  else if(t.includes(grp)&&/^[1-9]\d{0,2}[.,]\d{3}$/.test(t))g=grp;
  else if(!EN&&t.includes(dec)&&/^[1-9]\d{0,2},000$/.test(t))g=dec;
  if(g){const w=t.split(/[.,]/),n=t.split(g).length;if(!w.slice(1,n).every(x=>x.length===3)||!w[0]||w[0].length>3)return NaN;t=t.split(g).join('')}
  return /^(\d+([.,]\d*)?|[.,]\d+)$/.test(t)?parseFloat(t.replace(',','.')):NaN};
 // "8 triệu", "1,5tr", "8tr5", "8 triệu 500 nghìn", "2 tỷ rưỡi", "$3,300"
 const num=s=>{let t=clean(s).replace(/(\d|(?:k|nghin|ngan|tr|trieu|ty|ti|ruoi)) ?(?:vnd|dong|usd|dollars?|d)$/,'$1').replace(/[$₫€£%]/g,'').trim(),neg=false;
  if(/^[-+]/.test(t)){neg=t[0]==='-';t=t.slice(1).trim()}
  if(!t)return NaN;
  let v=0,last=Infinity,m;
  if(!new RegExp(`[a-z]`).test(t)){v=plain(t.replace(/ (?=\d{3}(\D|$))/g,''));return neg?-v:v}
  while(t){
   if(last<Infinity&&(m=t.match(/^ruoi$/))){v+=last/2;break}
   if(last<Infinity&&(m=t.match(/^(\d|\d{3})$/))){v+=+m[1]*last/(m[1].length===1?10:1000);break}
   m=t.match(new RegExp(`^([\\d.,]+) ?(${UN})(?![a-z]) ?`));if(!m)return NaN;
   const u=U[m[2]],x=plain(m[1]);if(!(u<last)||isNaN(x))return NaN;
   v+=x*u;last=u;t=t.slice(m[0].length)}
  return neg?-v:v};
 const fmt=v=>{if(!isFinite(v))return'—';let r=+v.toFixed(4);if(v&&Math.abs(v)<.001)r=+v.toPrecision(3);return(r||0).toLocaleString(NUM,{maximumFractionDigits:12})};
 const near=v=>Math.abs(+fmtRaw(v)-v)>1e-9*Math.max(1,Math.abs(v))?'≈':'=';
 const fmtRaw=v=>v&&Math.abs(v)<.001?v.toPrecision(3):v.toFixed(4);
 const br=v=>v<0?`(${fmt(v)})`:fmt(v);
 const eq=(t,v,u='')=>`${t} ${near(v)} ${fmt(v)}${u}`;
 const R={
  of:(a,b)=>({v:a*b/100,s:eq(`${br(a)} × ${br(b)} ÷ 100`,a*b/100)}),
  is:(a,b)=>({v:a/b*100,u:'%',s:eq(`${br(a)} ÷ ${br(b)} × 100`,a/b*100,'%')}),
  chg:(a,b)=>{const v=(b-a)/Math.abs(a)*100;return{v,u:'%',sg:1,s:eq(`(${fmt(b)} − ${br(a)}) ÷ ${fmt(Math.abs(a))} × 100`,v,'%')}},
  off:(a,b)=>({v:a-a*b/100,s:eq(`${br(a)} × (100 − ${br(b)}) ÷ 100`,a-a*b/100),x:L('Số tiền giảm: ','You save: ')+fmt(a*b/100)}),
  add:(a,b)=>({v:a+a*b/100,s:eq(`${br(a)} × (100 + ${br(b)}) ÷ 100`,a+a*b/100),x:L('Phần cộng thêm: ','Amount added: ')+fmt(a*b/100)}),
  orig:(a,b)=>({v:a/(100-b)*100,s:eq(`${br(a)} ÷ (100 − ${br(b)}) × 100`,a/(100-b)*100),x:L('Đã giảm: ','Discount was: ')+fmt(a/(100-b)*100-a)}),
  pre:(a,b)=>({v:a/(100+b)*100,s:eq(`${br(a)} ÷ (100 + ${br(b)}) × 100`,a/(100+b)*100),x:L('Phần đã cộng: ','Amount added was: ')+fmt(a-a/(100+b)*100)})};
 const run=(k,a,b)=>{const r=R[k](a,b);if(!isFinite(r.v))return null;r.t=(r.sg&&r.v>0?'+':'')+fmt(r.v)+(r.u||'');return r};
 const N=`([-+]?[$₫€£]?\\d[\\d.,]*(?: ?(?:${UN})(?![a-z])(?: ?\\d[\\d.,]*(?: ?(?:${UN})(?![a-z])| ?(?!\\d|[.,]| ?%| ?percent| ?phan)))?(?: ruoi)?)?(?: ?(?:vnd|dong|usd|dollars?|d)(?![a-z]))?)`,C='(?:%|phan tram|percent|pct)';
 const Q=[
  [`${N} (?:la gia )?(?:sau khi|sau|after)(?: da)? (?:giam|a)? ?${N} ?${C}(?: off| discount)?`,'orig'],
  [`${N} (?:la gia )?(?:sau khi|sau|after)(?: da)? (?:tang|cong|adding)(?: them)? ?${N} ?${C}`,'pre'],
  [`${N} ?(?:duoc )?(?:giam(?: gia)?|tru|off|minus|less|-) ?${N} ?${C}(?: off)?`,'off'],
  [`${N} ?${C} (?:off|discount on)(?: of)? ${N}`,'off',1],
  [`giam(?: gia)? ${N} ?${C}(?: cua| cho| tu)? ${N}`,'off',1],
  [`${N} ?(?:tang|cong|plus|increased by|\\+)(?: them)? ?${N} ?${C}`,'add'],
  [`(?:tang|cong|add)(?: them)? ${N} ?${C}(?: cua| cho| to)? ${N}`,'add',1],
  [`${N} ?${C} ?(?:cua|of|tren|x|\\*|×)? ?${N}`,'of'],
  [`${N} (?:la |bang |chiem |is )?(?:bao nhieu|may|what) ?(?:%|phan tram|percentage|percent)(?: cua| of| so voi| tren)? ${N}`,'is'],
  [`(?:what )?(?:%|percentage|percent) of ${N} is ${N}`,'is',1],
  [`(?:what )?(?:%|percentage|percent) is ${N}(?: out)? of ${N}`,'is'],
  [`${N} (?:out of|tren tong|tren) ${N}`,'is'],
  [`(?:tang |giam |change |increase |decrease )?(?:tu |from )?${N} ?(?:(?:tang|giam|len|xuong|den|toi|con|to|->|→) ?)+${N}`,'chg']].map(([r,k,f])=>[new RegExp('^'+r+'$'),k,f]);
 const ask=s=>{let t=clean(s).replace(/[?=]+/g,' ').replace(/\s+/g,' ').trim().replace(/^(?:what is|what's|whats|how much is|calculate|tinh|hoi)(?! ?(?:%|percent)) /,'').replace(/ (?:la|bang|thi con|con|is)? ?(?:bao nhieu(?: tien)?|may|how much|what)$/,'').trim();
  for(const[r,k,f]of Q){const m=t.match(r);if(!m)continue;let a=num(m[1]),b=num(m[2]);if(isNaN(a)||isNaN(b))continue;if(f)[a,b]=[b,a];return run(k,a,b)}
  return null};
 return{num,ask,run}})();
const PCR=[
['of',L('X% của Y là bao nhiêu?','What is X% of Y?'),L('Phần trăm (%)','Percent (%)'),'15',L('Của số','Of'),L('200.000','200'),L('Kết quả','Result')],
['is',L('X là bao nhiêu % của Y?','X is what percent of Y?'),L('Số','Number'),'30',L('So với tổng','Out of'),'120',L('Tỉ lệ','Percentage')],
['chg',L('Từ A đến B tăng hay giảm bao nhiêu %?','Percentage change from A to B'),L('Từ','From'),L('80.000','80'),L('Đến','To'),L('100.000','100'),L('Thay đổi','Change')],
['off',L('Giá sau khi giảm','Price after a discount'),L('Giá gốc','Original price'),L('450.000','120'),L('Giảm (%)','Discount (%)'),'30',L('Còn phải trả','You pay')],
['add',L('Cộng thêm phần trăm','Add a percentage'),L('Số ban đầu','Starting number'),L('12 triệu','3,000'),L('Cộng thêm (%)','Add (%)'),L('8','10'),L('Sau khi cộng','New total')],
['orig',L('Tính ngược giá gốc','Find the original price'),L('Giá sau khi giảm','Price after discount'),L('300.000','300'),L('Đã giảm (%)','Discount (%)'),'25',L('Giá gốc','Original price')]];
const PCX=L(['30% của 8 triệu','450k giảm 30%','42 trên 50','từ 80.000 lên 100.000','12 triệu tăng 8%'],['30% of $3300','20% off 85','42 out of 50','from 80 to 100','what percent of 120 is 30']);
tool('tinh-phan-tram','percentage-calculator','calc',L('Tính phần trăm','Percentage calculator'),L('Gõ câu hỏi như “30% của 8 triệu” để có đáp án ngay, hoặc dùng 6 phép tính có sẵn: giảm giá, tăng giảm, tính ngược giá gốc.','Type a question like “30% of 3300” for an instant answer, or use six ready-made sums: discounts, percent change, original price.'),'percent percentage calculator phan tram tang giam giam gia discount gia goc',
`<label for="pq">${L('Gõ câu hỏi của bạn','Type your question')}</label><input id="pq" type="text" class="pq" autocomplete="off" enterkeyhint="done" value="${PCX[0]}"><div class="exs" id="pe">${PCX.map(x=>`<button type="button">${x}</button>`).join('')}</div><div class="pa" id="pa" aria-live="polite"><b></b><span></span></div>
<h2 class="h3">${L('Hoặc chọn phép tính','Or pick a calculation')}</h2><div class="pcs">${PCR.map(([k,t,a,av,b,bv,r],i)=>`<section class="pc" data-k="${k}"><h3><i>${i+1}</i>${t}</h3><div class="pci"><div><label for="p${i}a">${a}</label><input id="p${i}a" type="text" inputmode="decimal" autocomplete="off" value="${av}"></div><div><label for="p${i}b">${b}</label><input id="p${i}b" type="text" inputmode="decimal" autocomplete="off" value="${bv}"></div></div><div class="pcr"><span>${r}</span><output for="p${i}a p${i}b"></output><button type="button" class="ic-b">${L('Sao chép','Copy')}</button></div><p class="note"></p></section>`).join('')}</div>`,
el=>{const q=el.querySelector('#pq'),pa=el.querySelector('#pa');
 const line=r=>r.s+(r.x?' | '+r.x:'');
 const ans=()=>{const r=PCT.ask(q.value),e=!q.value.trim();pa.classList.toggle('no',!r);pa.firstChild.textContent=r?r.t:'—';pa.lastChild.textContent=r?line(r):e?L('Đáp án sẽ hiện ở đây.','Your answer will appear here.'):L('Chưa hiểu câu này. Hãy thử viết như các ví dụ ở trên.','Could not read that one. Try wording it like the examples above.')};
 const row=c=>{const[a,b]=[...c.querySelectorAll('input')].map(i=>{const v=PCT.num(i.value);i.toggleAttribute('aria-invalid',!!i.value.trim()&&isNaN(v));if(i.hasAttribute('aria-invalid'))i.setAttribute('aria-invalid','true');return v});const r=isNaN(a)||isNaN(b)?null:PCT.run(c.dataset.k,a,b);c.querySelector('output').textContent=r?r.t:'—';c.querySelector('button').disabled=!r;c.querySelector('.note').textContent=r?line(r):''};
 el.oninput=e=>e.target===q?ans():row(e.target.closest('.pc'));
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.closest('#pe')){q.value=b.textContent;ans()}else copy(b.closest('.pc').querySelector('output').textContent)};
 ans();el.querySelectorAll('.pc').forEach(row)},
[L('Gõ câu hỏi vào ô đầu tiên, ví dụ “30% của 8 triệu”, hoặc bấm một ví dụ.','Type a question in the first box, such as “30% of 3300”, or tap an example.'),L('Hoặc điền hai số vào phép tính bạn cần. Có thể viết 8 triệu, 1,5tr, 200k.','Or fill in the two numbers for the sum you need. 1.5k and 2 million work too.'),L('Đáp án và cách tính hiện ngay khi bạn gõ.','The answer and the working appear as you type.')]);

/* ----- AI: skill, plugin, MCP finder ----- */
// Vietnamese (no accents) task words -> English terms used by the catalog. First English term is sent to the MCP Registry.
/* ----- AI trên trình duyệt: mô hình chạy trong src/ai-worker.js ----- */
let aiW=null;
const aiStop=()=>{if(aiW){aiW.terminate();aiW=null}};
// Gửi một việc cho worker. on(m) nhận từng tin; m.type 'error' là kết thúc do lỗi.
const aiRun=(msg,transfer,on)=>{if(!aiW){const src=(document.querySelector('script[src*="/assets/app.js"]')||{}).src||'';aiW=new Worker('/assets/ai-worker.js?v='+(src.split('v=')[1]||''),{type:'module'})}
 aiW.onmessage=e=>on(e.data);aiW.onerror=e=>{aiStop();on({type:'error',message:e.message||'worker'})};aiW.postMessage(msg,transfer||[])};
const mb=n=>(n/1048576).toLocaleString(NUM,{maximumFractionDigits:0});
const aiBar=`<div class="aibar" id="abw" hidden><progress id="ab" max="1"></progress><button id="ax">${L('Hủy','Cancel')}</button></div>`;
const aiProg=(el,v)=>{const w=el.querySelector('#abw'),b=el.querySelector('#ab');w.hidden=v===null;if(v>=0&&v!==null)b.value=v;else b.removeAttribute('value')};
const aiLoad=(el,m)=>{aiProg(el,m.total?m.got/m.total:-1);status(el,L(`Đang tải mô hình AI ${mb(m.got)}${m.total?'/'+mb(m.total):''} MB, chỉ tải ở lần đầu…`,`Downloading the AI model ${mb(m.got)}${m.total?'/'+mb(m.total):''} MB, first time only…`))};
const aiErr=(el,m)=>{aiStop();aiProg(el,null);console.error(m);status(el,/fetch|network|HTTP|Load failed/i.test(m)?L('Không tải được mô hình AI. Hãy kiểm tra mạng rồi thử lại.','Could not download the AI model. Check your connection and try again.'):L('Máy không chạy được mô hình, có thể do thiếu bộ nhớ. Hãy đóng bớt tab hoặc thử tệp nhỏ hơn.','The model could not run, possibly for lack of memory. Close some tabs or try a smaller file.'),1)};
const aiImage=async f=>{try{return await createImageBitmap(f)}catch(e){throw new Error(L('Không mở được ảnh này. Hãy dùng JPG, PNG hoặc WebP.','Could not open this image. Please use JPG, PNG or WebP.'))}};
const cnv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// iPhone, iPad không vẽ được canvas quá 16 triệu điểm ảnh
const maxPx=()=>/iP(hone|ad|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1)?16.7e6:50e6;
const pngOut=(c,name)=>c.toBlob(b=>b?dl(b,name):toast(L('Ảnh quá lớn để lưu','The image is too large to save')),'image/png');
const IMG_ACC='image/png,image/jpeg,image/webp,image/avif,image/bmp,image/gif';

tool('xoa-nen-anh','remove-background','ai',L('Xóa nền ảnh','Background remover'),L('Tách người, sản phẩm, con vật khỏi nền bằng AI, tải ảnh PNG nền trong suốt hoặc đổi màu nền. Ảnh không rời khỏi máy bạn.','Cut people, products and pets out of their background with AI, then save a transparent PNG or pick a new colour. Your photo never leaves your device.'),'xoa nen anh tach nen xoa phong remove background bg removal trong suot transparent png anh the san pham cutout',
drop('f',IMG_ACC,L('ảnh JPG, PNG, WebP','JPG, PNG or WebP image'))+`<p class="note" id="st" aria-live="polite">${L('Lần đầu cần tải mô hình AI khoảng 90 MB, các lần sau dùng lại ngay. Ảnh được xử lý trên máy bạn.','The first run downloads an AI model of about 90 MB, then it is reused. Your image is processed on your device.')}</p>${aiBar}
<div id="res" hidden><div class="tabs" id="bgc"><button class="on" data-v="">${L('Trong suốt','Transparent')}</button><button data-v="#ffffff">${L('Trắng','White')}</button><button data-v="#111318">${L('Đen','Black')}</button><button data-v="#1f6fd6">${L('Xanh ảnh thẻ','ID photo blue')}</button><label class="pick"><input type="color" id="col" value="#c6f432">${L('Màu khác','Other colour')}</label></div><div class="stage checker"><canvas id="cv"></canvas></div><div class="btns"><button class="pri" id="d">${L('Tải PNG','Download PNG')}</button><button id="o">${L('Xem ảnh gốc','Show original')}</button></div></div>`,
el=>{const g=i=>el.querySelector(i),cv=g('#cv');let src=null,cut=null,name='anh',color='',orig=false,job=0;
 const draw=()=>{if(!cut)return;const x=cv.getContext('2d');cv.width=cut.width;cv.height=cut.height;if(orig)return x.drawImage(src,0,0);if(color){x.fillStyle=color;x.fillRect(0,0,cv.width,cv.height)}x.drawImage(cut,0,0)};
 const orgBtn=()=>g('#o').textContent=orig?L('Xem ảnh đã xóa nền','Show result'):L('Xem ảnh gốc','Show original');
 bindDrop(el,'f',async f=>{const id=++job;aiStop();g('#res').hidden=true;cut=null;let b;
  try{b=await aiImage(f)}catch(e){aiProg(el,null);return status(el,e.message,1)}
  if(id!=job)return;name=baseName(f);
  const k=Math.min(1,Math.sqrt(16e6/(b.width*b.height)));src=cnv(Math.round(b.width*k),Math.round(b.height*k));src.getContext('2d').drawImage(b,0,0,src.width,src.height);b.close();
  const s=cnv(1024,1024),sx=s.getContext('2d',{willReadFrequently:true});sx.imageSmoothingQuality='high';sx.fillStyle='#fff';sx.fillRect(0,0,1024,1024);sx.drawImage(src,0,0,1024,1024);
  const data=sx.getImageData(0,0,1024,1024).data;aiProg(el,-1);status(el,L('Đang chuẩn bị mô hình…','Preparing the model…'));
  aiRun({cmd:'bg',data},[data.buffer],m=>{
   if(m.type=='load')aiLoad(el,m);
   else if(m.type=='run'){aiProg(el,-1);status(el,L('Đang tách nền, thường mất vài giây…','Removing the background, usually a few seconds…'))}
   else if(m.type=='error')aiErr(el,m.message);
   else if(m.type=='mask'){const im=new ImageData(1024,1024);for(let i=0;i<m.mask.length;i++)im.data[i*4+3]=m.mask[i];sx.putImageData(im,0,0);
    cut=cnv(src.width,src.height);const x=cut.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(src,0,0);x.globalCompositeOperation='destination-in';x.drawImage(s,0,0,cut.width,cut.height);
    orig=false;orgBtn();draw();aiProg(el,null);g('#res').hidden=false;status(el,L(`Xong: ${cut.width} x ${cut.height} điểm ảnh.`,`Done: ${cut.width} x ${cut.height} pixels.`)+(k<1?' '+L('Ảnh gốc quá lớn nên đã thu nhỏ bớt.','The original was very large, so it was scaled down.'):''))}})});
 const setCol=(v,b)=>{color=v;orig=false;orgBtn();g('#bgc').querySelectorAll('button,.pick').forEach(x=>x.classList.toggle('on',x==b));draw()};
 g('#bgc').onclick=e=>{const b=e.target.closest('button');if(b)setCol(b.dataset.v,b)};g('#col').oninput=e=>setCol(e.target.value,g('.pick'));
 g('#o').onclick=()=>{orig=!orig;orgBtn();draw()};
 g('#ax').onclick=()=>{job++;aiStop();aiProg(el,null);status(el,L('Đã hủy.','Cancelled.'))};
 g('#d').onclick=()=>{if(orig){orig=false;orgBtn();draw()}pngOut(cv,name+L('-xoa-nen','-no-bg')+'.png')}},
[L('Chọn hoặc kéo thả một tấm ảnh.','Choose or drop an image.'),L('Lần đầu, chờ trang tải mô hình AI khoảng 90 MB.','The first time, wait for the 90 MB AI model to download.'),L('Giữ nền trong suốt hoặc chọn nền trắng, xanh ảnh thẻ, màu bất kỳ.','Keep it transparent, or pick white, ID photo blue or any colour.'),L('Bấm Tải PNG để lưu ảnh đúng kích thước gốc.','Press Download PNG to save it at the original size.')]);

tool('lam-net-anh','image-upscaler','ai',L('Làm nét, phóng to ảnh','AI image upscaler'),L('Làm nét ảnh mờ, ảnh vỡ và phóng to gấp 2 hoặc gấp 4 lần bằng AI, xem trước và sau ngay trên trình duyệt.','Sharpen blurry or blocky images and enlarge them 2x or 4x with AI, with a before and after view, right in your browser.'),'lam net anh phong to anh tang do phan giai upscale enhance sharpen image enlarger anh mo vo hd 4k real esrgan',
drop('f',IMG_ACC,L('ảnh JPG, PNG, WebP','JPG, PNG or WebP image'))+`<label>${L('Kích thước ảnh ra','Output size')}</label><div class="tabs" id="sc"><button data-v="1">${L('Chỉ làm nét','Sharpen only')}</button><button class="on" data-v="2">${L('Gấp 2','2x')}</button><button data-v="4">${L('Gấp 4','4x')}</button></div>
<p class="note" id="st" aria-live="polite">${L('Hợp nhất với ảnh nhỏ, ảnh tải từ mạng, ảnh bị nén. Ảnh được xử lý trên máy bạn.','Works best on small, downloaded or compressed images. Your image is processed on your device.')}</p>${aiBar}
<div id="res" hidden><div class="stage cmp" id="cmp"><canvas id="cv"></canvas><canvas id="cb"></canvas><i></i><span>${L('Trước','Before')}</span><span>${L('Sau','After')}</span><input type="range" id="rg" min="0" max="100" value="50" aria-label="${L('So sánh trước và sau','Compare before and after')}"></div><div class="btns"><button class="pri" id="d" disabled>${L('Tải PNG','Download PNG')}</button><button id="j" disabled>${L('Tải JPG','Download JPG')}</button></div></div>`,
el=>{const g=i=>el.querySelector(i),cv=g('#cv'),cb=g('#cb');let bmp=null,name='anh',scale=2,job=0,noGpu=false,wd;
 const LIM=4e6;
 const cmp=()=>g('#cmp').style.setProperty('--p',g('#rg').value+'%');g('#rg').oninput=cmp;cmp();
 const ready=v=>{g('#d').disabled=g('#j').disabled=!v};
 const stop=()=>{job++;clearTimeout(wd);aiStop();aiProg(el,null)};
 const run=()=>{if(!bmp)return;stop();const id=job;let k=Math.min(1,Math.sqrt(Math.min(LIM,maxPx()/scale/scale)/(bmp.width*bmp.height)));
  const w=Math.max(1,Math.floor(bmp.width*k)),h=Math.max(1,Math.floor(bmp.height*k)),s=cnv(w,h),sx=s.getContext('2d',{willReadFrequently:true});sx.imageSmoothingQuality='high';sx.drawImage(bmp,0,0,w,h);
  const im=sx.getImageData(0,0,w,h),data=im.data;let alpha=false;for(let i=3;i<data.length;i+=4)if(data[i]<255){alpha=true;break}
  const W=w*scale,H=h*scale;
  for(const c of [cv,cb]){c.width=W;c.height=H;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(s,0,0,W,H)}
  g('#res').hidden=false;ready(false);aiProg(el,-1);status(el,L('Đang chuẩn bị mô hình…','Preparing the model…'));
  const size=`${W} x ${H}`,small=k<1?' '+L('Ảnh gốc lớn nên đã thu nhỏ trước khi xử lý.','The original is large, so it was scaled down first.'):'';let t0=0;
  aiRun({cmd:'up',data,w,h,scale,gpu:!noGpu},[data.buffer],m=>{if(id!=job)return;
   if(m.type=='load')aiLoad(el,m);
   else if(m.type=='run'){t0=performance.now();aiProg(el,0);status(el,L('Đang làm nét…','Enhancing…'));clearTimeout(wd);if(m.gpu)wd=setTimeout(()=>{noGpu=true;run()},45000)}
   else if(m.type=='tile'){clearTimeout(wd);cv.getContext('2d').putImageData(new ImageData(m.data,m.w,m.h),m.x,m.y);aiProg(el,m.i/m.n);const left=Math.round((performance.now()-t0)/m.i*(m.n-m.i)/1000);status(el,L(`Đang làm nét ${m.i}/${m.n} phần, còn khoảng ${left} giây…`,`Enhancing part ${m.i} of ${m.n}, about ${left} seconds left…`))}
   else if(m.type=='error'){clearTimeout(wd);aiErr(el,m.message)}
   else if(m.type=='done'){if(alpha){const x=cv.getContext('2d');x.globalCompositeOperation='destination-in';x.drawImage(s,0,0,W,H);x.globalCompositeOperation='source-over'}aiProg(el,null);ready(true);status(el,L(`Xong: ${size} điểm ảnh. Kéo thanh trượt trên ảnh để so sánh.`,`Done: ${size} pixels. Drag the slider on the image to compare.`)+small)}})};
 bindDrop(el,'f',async f=>{stop();const id=job;let b;try{b=await aiImage(f)}catch(e){return status(el,e.message,1)}if(id!=job)return;if(bmp)bmp.close();bmp=b;name=baseName(f);run()});
 g('#sc').onclick=e=>{const b=e.target.closest('button');if(!b)return;g('#sc').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b));scale=+b.dataset.v;run()};
 g('#ax').onclick=()=>{stop();status(el,L('Đã hủy.','Cancelled.'))};
 const nm=()=>name+(scale>1?`-x${scale}`:L('-lam-net','-sharp'));
 g('#d').onclick=()=>pngOut(cv,nm()+'.png');
 g('#j').onclick=()=>{const c=cnv(cv.width,cv.height),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(cv,0,0);c.toBlob(b=>b?dl(b,nm()+'.jpg'):toast(L('Ảnh quá lớn để lưu','The image is too large to save')),'image/jpeg',.92)}},
[L('Chọn hoặc kéo thả tấm ảnh mờ, nhỏ hoặc bị vỡ.','Choose or drop a small, blurry or blocky image.'),L('Chọn chỉ làm nét, phóng to gấp 2 hoặc gấp 4.','Pick sharpen only, 2x or 4x.'),L('Chờ AI xử lý từng phần, kéo thanh trượt để so sánh trước và sau.','Wait while the AI works part by part, then drag the slider to compare.'),L('Tải về dạng PNG hoặc JPG.','Download as PNG or JPG.')]);

const ASR_LANG=[['vi','Tiếng Việt','Vietnamese'],['en','Tiếng Anh','English'],['zh','Tiếng Trung','Chinese'],['ja','Tiếng Nhật','Japanese'],['ko','Tiếng Hàn','Korean'],['fr','Tiếng Pháp','French'],['de','Tiếng Đức','German'],['es','Tiếng Tây Ban Nha','Spanish'],['pt','Tiếng Bồ Đào Nha','Portuguese'],['it','Tiếng Ý','Italian'],['ru','Tiếng Nga','Russian'],['id','Tiếng Indonesia','Indonesian'],['th','Tiếng Thái','Thai']];
const clock=s=>{s=Math.floor(s);const h=Math.floor(s/3600),p=n=>String(n).padStart(2,'0');return (h?h+':':'')+p(Math.floor(s/60)%60)+':'+p(s%60)};
tool('giong-noi-thanh-chu','speech-to-text','ai',L('Chuyển giọng nói thành chữ','Speech to text'),L('Gỡ băng ghi âm, cuộc họp, bài giảng thành văn bản bằng AI chuyên tiếng Việt. Chọn tệp hoặc ghi âm trực tiếp, âm thanh không rời khỏi máy bạn.','Turn recordings, meetings and lectures into text with AI. Pick a file or record on the spot. The audio never leaves your device.'),'giong noi thanh chu go bang ghi am speech to text transcribe audio voice whisper phowhisper mp3 m4a wav chuyen am thanh thanh van ban',
drop('f','audio/*,video/*,.mp3,.m4a,.wav,.ogg,.opus,.webm,.mp4,.aac,.flac',L('MP3, M4A, WAV, MP4…','MP3, M4A, WAV, MP4…'))+`<div class="btns"><button id="rec">● ${L('Ghi âm trực tiếp','Record now')}</button></div>
<div class="row"><div><label for="lg">${L('Ngôn ngữ nói','Spoken language')}</label><select id="lg">${ASR_LANG.map(([v,a,b])=>`<option value="${v}"${v==L('vi','en')?' selected':''}>${L(a,b)}</option>`).join('')}</select></div><div><label for="md">${L('Mô hình','Model')}</label><select id="md"><option value="fast">${L('Nhanh (tải 80 MB)','Fast (80 MB download)')}</option><option value="best">${L('Kỹ hơn, chậm hơn (tải 250 MB)','More careful, slower (250 MB download)')}</option></select></div></div>
<p class="note" id="st" aria-live="polite">${L('Mô hình AI chỉ tải ở lần đầu. Âm thanh được xử lý trên máy bạn, không tải lên đâu cả.','The AI model is downloaded once. Your audio is processed on your device and never uploaded.')}</p>${aiBar}
<div class="btns"><button class="pri" id="go" disabled>${L('Chuyển thành chữ','Transcribe')}</button></div>
<div class="check"><label><input type="checkbox" id="ts"> ${L('Ghi mốc thời gian','Show timestamps')}</label></div><textarea id="o" placeholder="${L('Văn bản sẽ hiện dần ở đây','The text will appear here as it goes')}"></textarea><div class="btns"><button id="c">${L('Sao chép','Copy')}</button><button id="d">${L('Tải .txt','Download .txt')}</button></div>`,
el=>{const g=i=>el.querySelector(i),o=g('#o');let audio=null,name='ghi-am',seg=[],busy=false,job=0,mr=null,tick;
 const render=()=>{o.value=g('#ts').checked?seg.map(s=>`[${clock(s.start)}] ${s.text}`).join('\n'):seg.map(s=>s.text).join(' ')};
 const lang=()=>{const vi=g('#lg').value=='vi';g('#md').disabled=!vi;if(!vi)g('#md').value='fast'};lang();g('#lg').onchange=lang;
 const setBusy=v=>{busy=v;g('#go').disabled=v||!audio;g('#rec').disabled=v};
 const stop=()=>{job++;if(busy)aiStop();aiProg(el,null);setBusy(false)};
 const open=async(blob,nm)=>{stop();const id=job;audio=null;setBusy(false);name=nm;status(el,L('Đang đọc âm thanh…','Reading the audio…'));
  try{const c=new OfflineAudioContext(1,1,16000),b=await c.decodeAudioData(await blob.arrayBuffer());if(id!=job)return;const n=b.numberOfChannels,a=new Float32Array(b.length);for(let ch=0;ch<n;ch++){const x=b.getChannelData(ch);for(let i=0;i<a.length;i++)a[i]+=x[i]/n}
   if(a.length<3200)throw 0;audio=a;setBusy(false);status(el,L(`Đã mở, dài ${clock(a.length/16000)}. Bấm Chuyển thành chữ để bắt đầu.`,`Ready, ${clock(a.length/16000)} long. Press Transcribe to start.`))}
  catch(e){if(id==job)status(el,L('Không đọc được âm thanh trong tệp này. Hãy thử MP3, M4A hoặc WAV.','Could not read any audio from this file. Try MP3, M4A or WAV.'),1)}};
 bindDrop(el,'f',f=>open(f,baseName(f)));
 g('#rec').onclick=async()=>{if(mr){mr.stop();return}
  let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){return status(el,L('Chưa dùng được micro. Hãy cho phép trang dùng micro trong trình duyệt.','The microphone is not available. Allow microphone access in your browser.'),1)}
  stop();const parts=[],t0=Date.now();mr=new MediaRecorder(st);mr.ondataavailable=e=>e.data.size&&parts.push(e.data);
  const show=()=>status(el,L('Đang ghi âm ','Recording ')+clock((Date.now()-t0)/1000));
  mr.onstop=()=>{clearInterval(tick);st.getTracks().forEach(t=>t.stop());const type=mr.mimeType;mr=null;g('#rec').textContent='● '+L('Ghi âm trực tiếp','Record now');g('#f-n').textContent='';open(new Blob(parts,{type}),L('ghi-am','recording'))};
  audio=null;g('#go').disabled=true;mr.start();g('#rec').textContent='■ '+L('Dừng ghi','Stop');show();tick=setInterval(show,500)};
 g('#go').onclick=()=>{if(!audio||busy)return;const id=++job,l=g('#lg').value,a=audio.slice();seg=[];o.value='';setBusy(true);aiProg(el,-1);status(el,L('Đang chuẩn bị mô hình…','Preparing the model…'));let t0=0;
  aiRun({cmd:'asr',audio:a,model:l=='vi'?g('#md').value:'multi',lang:l},[a.buffer],m=>{if(id!=job)return;
   if(m.type=='load')aiLoad(el,m);
   else if(m.type=='run'){t0=performance.now();aiProg(el,m.n>1?0:-1);status(el,L('Đang nghe và chép lại…','Listening and writing…'))}
   else if(m.type=='text'){if(m.text)seg.push(m);render();aiProg(el,m.i/m.n);const left=(performance.now()-t0)/m.i*(m.n-m.i)/1000;status(el,L(`Đã chép ${m.i}/${m.n} đoạn, còn khoảng ${clock(left)}.`,`${m.i} of ${m.n} parts done, about ${clock(left)} left.`))}
   else if(m.type=='error'){setBusy(false);aiErr(el,m.message)}
   else if(m.type=='done'){aiProg(el,null);setBusy(false);status(el,seg.length?L(`Xong: ${words(o.value).length.toLocaleString(NUM)} từ. Hãy nghe lại và sửa tên riêng, con số.`,`Done: ${words(o.value).length.toLocaleString(NUM)} words. Check names and numbers against the audio.`):L('Không nghe thấy tiếng nói trong tệp này.','No speech was found in this file.'),!seg.length)}})};
 g('#ts').onchange=()=>{if(seg.length)render()};
 g('#ax').onclick=()=>{stop();status(el,L('Đã hủy. Phần đã chép vẫn còn bên dưới.','Cancelled. What was transcribed so far is kept below.'))};
 g('#c').onclick=()=>copy(o.value);g('#d').onclick=()=>dl(new Blob(['\ufeff'+o.value],{type:'text/plain;charset=utf-8'}),name+'.txt')},
[L('Chọn tệp ghi âm, video, hoặc bấm Ghi âm trực tiếp.','Choose an audio or video file, or press Record now.'),L('Chọn ngôn ngữ nói. Tiếng Việt dùng mô hình riêng nên chính xác hơn.','Pick the spoken language. Vietnamese has its own dedicated model.'),L('Bấm Chuyển thành chữ, văn bản hiện dần theo từng đoạn.','Press Transcribe and the text appears part by part.'),L('Đọc lại, sửa trực tiếp trong ô rồi sao chép hoặc tải .txt.','Review and edit it in the box, then copy or download a .txt file.')]);

const AI_SYN=[
['slide|slides|thuyet trinh|trinh chieu|powerpoint|bai giang|pitch deck|ppt|presentation|deck','pptx slides presentation powerpoint deck'],
['word|van ban|soan thao|tai lieu|docx|bao cao|document|report','docx document word docs report'],
['excel|bang tinh|sheet|xlsx|csv|spreadsheet','xlsx spreadsheet excel sheets csv'],
['pdf|hoa don|scan|invoice|invoices','pdf ocr invoice'],
['email|emails|thu dien tu|gmail|outlook|mail|hop thu|inbox','email gmail outlook inbox'],
['lich hen|lich lam viec|lich hop|cuoc hop|meeting|meetings|dat lich|bien ban hop|google calendar|calendar','meeting calendar schedule granola zoom'],
['thiet ke|logo|banner|poster|anh bia|giao dien|ui|ux|design','design canva figma graphics'],
['hinh|tao anh|chinh anh|sua anh|xoa phong|anh san pham|buc anh|photoshop|hinh anh|image|images|photo','image photo adobe photoshop'],
['video|dung phim|clip|tiktok|youtube|reels|videos','video remotion'],
['am thanh|giong noi|doc thanh tieng|podcast|nhac|chep loi|phu de|audio|voice|transcribe','audio voice speech podcast transcription'],
['tim kiem|tra cuu|nghien cuu|search|tin tuc|research','search research news'],
['cao du lieu|cao web|crawl|scrape|scraper|scraping|lay du lieu web|thu thap du lieu','scraping crawl scrape extract firecrawl'],
['trinh duyet|browser|chrome|tu dong hoa web|kiem thu web','browser playwright chrome'],
['code|lap trinh|viet code|debug|sua loi|review code|ma nguon|python|javascript|coding','code debugging review'],
['github|git|pull request|commit|gitlab','github git'],
['website|trang web|landing page|wordpress|wix|lam web','website wordpress wix frontend'],
['trien khai|deploy|hosting|may chu|ten mien|dns','deploy hosting vercel netlify cloudflare'],
['database|co so du lieu|sql|postgres|mysql','database sql postgres'],
['phan tich|thong ke|bieu do|dashboard|so lieu|phan tich du lieu|analytics|analyze|chart','analytics analysis dashboard charts'],
['seo|tu khoa|xep hang|google search','seo semrush keywords ranking'],
['viet bai|bai viet|blog|noi dung|content|copywriting|caption|writing|article','writing content blog copywriting'],
['marketing|quang cao|ads|chien dich|tiep thi','marketing ads campaign'],
['mang xa hoi|facebook|instagram|dang bai|social|linkedin|fanpage','social posts postiz'],
['ban hang|crm|khach hang|lead|leads|sales|cham soc khach','crm sales leads hubspot'],
['shop|cua hang|shopify|thuong mai dien tu|ecommerce|san pham|online store','shopify ecommerce store'],
['thanh toan|ke toan|tai chinh|stripe|so sach|dau tu|chung khoan|payment|payments|accounting|finance','payments finance accounting quickbooks'],
['quan ly du an|cong viec|task|tasks|jira|trello|viec can lam|todo|project management','tasks project issues jira linear asana trello'],
['ghi chu|notion|obsidian|wiki|kien thuc|so tay|notes','notion notes obsidian knowledge wiki'],
['chat|slack|tin nhan|telegram|discord|teams|zalo|whatsapp|messaging','slack messaging chat telegram discord'],
['file|tep|thu muc|drive|dropbox|luu tru|dam may|files','drive files storage dropbox'],
['bao mat|lo hong|security|ma doc|hack|an toan|vulnerability','security vulnerability'],
['giam sat|log|loi he thong|monitor|su co|monitoring','monitoring logs errors observability'],
['app di dong|ung dung dien thoai|ios|android|flutter|react native|mobile app','mobile ios android expo flutter'],
['game|tro choi|unity|games','game unity'],
['3d|mo hinh 3d|cad|in 3d','3d cad blender'],
['phap ly|luat|hop dong|van ban phap luat|legal|contract','legal law contract'],
['hoc tap|khoa hoc truc tuyen|giao duc|on thi|day hoc|bai tap|learning|course','learning course education'],
['khoa hoc|sinh hoc|hoa hoc|bai bao|y te|y hoc|science|papers','science research biology chemistry literature'],
['ban do|dia diem|map|maps|vi tri','maps location places'],
['dich thuat|dich sang|dich van ban|dich tai lieu|phien dich|bien dich|translate|translation','translate translation'],
['tu dong hoa|workflow|quy trinh|zapier|n8n|ket noi ung dung|automation|automate','automation workflow zapier n8n'],
['tao skill|tao plugin|tao mcp|xay dung agent|agent|chatbot|build mcp|build agent','skill mcp agent builder'],
['mo hinh ai|machine learning|huan luyen|hugging face','models huggingface training'],
['tai lieu ky thuat|api|thu vien|docs|documentation','documentation docs library'],
['tri nho|ghi nho|nho lau dai|memory','memory remember'],
['terminal|dong lenh|may tinh|lenh|shell','terminal shell']];
// Every trigger phrase, longest first, so "dich tai lieu" wins over "tai lieu".
const AI_PH=AI_SYN.flatMap(([vi],g)=>vi.split('|').map(p=>[p,g])).sort((a,b)=>b[0].length-a[0].length);
const AI_STOP=new Set('make read send write create build get find manage doc viet tao gui dang xem sua quan cong viec chay tim kiem dung cai nhanh tot nhat hon toi minh muon can lam giup cho mot cac nhung de va voi bang ban hay the nao sao viec cong cu ve tu cua co khong duoc nhu i want need to help me with a an the for of and my can how do using use some tool tools ai'.split(' '));
const AI_PF={claude:'Claude',chatgpt:'ChatGPT',codex:'Codex',antigravity:'Antigravity',any:L('Mọi AI có MCP','Any MCP client')};
const AI_CAT={dev:L('Lập trình','Development'),work:L('Công việc','Productivity'),comm:L('Liên lạc','Communication'),data:L('Dữ liệu','Data'),ops:L('Vận hành','Monitoring'),security:L('Bảo mật','Security'),design:L('Thiết kế','Design'),media:L('Âm thanh, video','Media'),web:L('Web','Web'),docs:L('Tài liệu','Documents'),learn:L('Học tập','Learning'),science:L('Khoa học','Science'),finance:L('Tài chính','Finance'),sales:L('Bán hàng','Sales'),marketing:'Marketing',legal:L('Pháp lý','Legal'),other:L('Khác','Other')};
const AI_EX=EN?['make slides','read PDF invoices','send emails','design a poster','scrape a website','post to Facebook','manage tasks','query a database','edit videos','SEO']:['làm slide thuyết trình','đọc hóa đơn PDF','gửi email','thiết kế poster','cào dữ liệu web','đăng bài Facebook','quản lý công việc','truy vấn database','dựng video','SEO'];
const aiQuery=raw=>{let s=' '+noAccent(raw.toLowerCase()).replace(/[^a-z0-9.+#]+/g,' ')+' ';const hit=new Set;for(const [p,g] of AI_PH)if(s.includes(' '+p+' ')){hit.add(g);s=s.split(' '+p+' ').join('  ')}const gr=[...hit].sort((a,b)=>a-b).map(g=>AI_SYN[g][1].split(' '));const tk=[...new Set(s.trim().split(/\s+/).filter(w=>w.length>2&&!AI_STOP.has(w)))];return{tk,gr,ex:[...new Set(gr.flat())]}};
const aiUrl=u=>/^https?:\/\//.test(u||'')?u:'';
const aiCard=(x,live)=>{const u=aiUrl(x.u),i=x.i||'';return `<div class="aic"><div class="aih"><b>${esc(x.n)}</b>${(x.t||[]).map(t=>`<span class="tg t-${t}">${t=='mcp'?'MCP':t=='skill'?'Skill':'Plugin'}</span>`).join('')}</div><p>${esc(!EN&&x.dv||x.d||'')}</p><div class="aim">${(x.p||[]).map(p=>`<span class="pf">${AI_PF[p]||esc(p)}</span>`).join('')}<span>${esc([x.by,AI_CAT[x.c]].filter(Boolean).join(' · '))}</span>${live?`<span class="warn">${L('Chưa kiểm duyệt','Unvetted')}</span>`:''}</div><div class="aia">${i?`<code title="${esc(/^https?:/.test(i)?L('Địa chỉ máy chủ MCP','MCP server URL'):L('Lệnh cài','Install command'))}">${esc(i)}</code><button data-v="${esc(i)}">${L('Chép','Copy')}</button>`:''}${u?`<a href="${esc(u)}" target="_blank" rel="noopener nofollow">${L('Chi tiết','Details')} ↗</a>`:''}</div></div>`};
const aiLinks=term=>{const q=encodeURIComponent(term||'');return [['Claude: '+L('Kết nối & plugin','Connectors & plugins'),'https://claude.com/connectors'],['ChatGPT Apps','https://chatgpt.com/apps'],['Antigravity Marketplace','https://antigravity.google/docs/marketplace'],['Gemini CLI Extensions','https://geminicli.com/extensions/'+(q?'?name='+q:'')],['MCP Registry','https://registry.modelcontextprotocol.io/'],['Smithery','https://smithery.ai/'],['Glama MCP','https://glama.ai/mcp/servers'],['PulseMCP','https://www.pulsemcp.com/servers'],['skills.sh','https://skills.sh/'],['GitHub: '+L('skill','skills'),'https://github.com/search?type=repositories&q='+encodeURIComponent((term||'')+' agent skills')],['GitHub: MCP','https://github.com/search?type=repositories&q='+encodeURIComponent((term||'')+' mcp server')]].map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener nofollow">${esc(n)} ↗</a>`).join('')};
tool('tim-skill-ai','ai-skill-finder','ai',L('Tìm skill, plugin, MCP cho AI','AI skill, plugin & MCP finder'),L('Gõ việc bạn muốn AI làm, tìm ngay skill, plugin và máy chủ MCP phù hợp cho Claude, ChatGPT, Codex, Google Antigravity và Gemini, kèm lệnh cài.','Describe the job you want AI to do and find matching skills, plugins and MCP servers for Claude, ChatGPT, Codex, Google Antigravity and Gemini, with install commands.'),'tim skill plugin mcp ai claude chatgpt gemini antigravity codex cursor connector ket noi tien ich mo rong extension agent skills marketplace cho plugin may chu mcp server finder directory',
`<label for="aq">${L('Bạn muốn AI làm việc gì?','What do you want AI to do?')}</label><div class="row"><input id="aq" type="text" autocomplete="off" placeholder="${L('Ví dụ: làm slide thuyết trình, đọc hóa đơn PDF, đăng bài Facebook…','e.g. make slides, read PDF invoices, post to Facebook…')}"><button class="pri" id="ago" style="flex:0 0 auto">${L('Tìm','Search')}</button></div>
<div class="exs" id="aex">${AI_EX.map(x=>`<button>${x}</button>`).join('')}</div>
<div class="ai-f"><div><label>${L('Dùng cho','Works with')}</label><div class="tabs" id="apf"><button class="on" data-v="">${L('Tất cả','All')}</button><button data-v="claude">Claude</button><button data-v="chatgpt">ChatGPT</button><button data-v="codex">Codex</button><button data-v="antigravity">Antigravity / Gemini</button></div></div><div><label>${L('Loại','Type')}</label><div class="tabs" id="atf"><button class="on" data-v="">${L('Tất cả','All')}</button><button data-v="skill">Skill</button><button data-v="plugin">Plugin</button><button data-v="mcp">MCP</button></div></div></div>
<p class="note" id="ast" aria-live="polite">${L('Đang tải danh mục…','Loading the catalog…')}</p><div class="ai-list" id="ao"></div><div class="btns" style="justify-content:center"><button id="amore" hidden>${L('Xem thêm','Show more')}</button></div>
<h2 class="h3" id="alh" hidden>${L('Thêm từ MCP Registry chính thức','More from the official MCP Registry')}</h2><p class="note" id="aln" hidden>${L('Kết quả trực tiếp, do nhà phát triển tự đăng và chưa được kiểm duyệt. Hãy đọc kỹ trước khi cài: máy chủ MCP có thể đọc dữ liệu và chạy lệnh thay bạn.','Live results, self-published by developers and not vetted. Read before installing: an MCP server can read your data and run actions for you.')}</p><div class="ai-list" id="alive"></div>
<h2 class="h3">${L('Tìm tiếp ở các kho khác','Keep searching elsewhere')}</h2><div class="alinks" id="alk">${aiLinks('')}</div>`,
el=>{const g=i=>el.querySelector(i),q=g('#aq');let DB=null,pf='',tf='',shown=24,last='',live={},timer;
 const src=(document.querySelector('script[src*="/assets/app.js"]')||{}).src||'',ver=(src.split('v=')[1]||'');
 const prep=x=>{x.h=noAccent([x.n,x.d,x.dv,x.k,x.by,AI_CAT[x.c],(x.t||[]).join(' ')].filter(Boolean).join(' ').toLowerCase());x.nl=noAccent(x.n.toLowerCase());return x};
 const ok=x=>(!pf||x.p.includes(pf)||x.p.includes('any'))&&(!tf||x.t.includes(tf));
 const re=w=>new RegExp('(^|[^a-z0-9])'+w.replace(/[.+#]/g,'\\$&')+'(e?s)?($|[^a-z0-9])');
 const run=()=>{if(!DB)return;const {tk,gr,ex}=aiQuery(q.value),T1=tk.map(re),G=gr.map(a=>a.map(re));
  let list=DB.items.filter(ok).map((x,i)=>{let s=0,n=0;for(const r of T1){const v=r.test(x.nl)?5:r.test(x.h)?2:0;s+=v;n+=!!v}for(const g of G){let m=0,c=0;g.forEach((r,j)=>{const w=j?1:2,v=r.test(x.nl)?3*w:r.test(x.h)?1.5*w:0;if(v)c++;m=Math.max(m,v)});s+=m+(c>1?(c-1)*.6:0);n+=!!m}return[x,s*n,i]});
  if(T1.length||G.length)list=list.filter(r=>r[1]>0).sort((a,b)=>b[1]-a[1]||a[2]-b[2]);
  g('#ao').innerHTML=list.slice(0,shown).map(r=>aiCard(r[0])).join('')||`<p class="note">${L('Chưa thấy mục phù hợp trong danh mục. Thử từ khóa khác, hoặc xem kết quả từ MCP Registry và các kho bên dưới.','Nothing matched in the catalog. Try other words, or see the MCP Registry results and the directories below.')}</p>`;
  g('#amore').hidden=list.length<=shown;
  g('#ast').textContent=q.value.trim()?L(`Tìm thấy ${list.length} mục phù hợp.`,`${list.length} matches.`)+(ex.length?' '+L('Đã hiểu thành: ','Also searched for: ')+ex.slice(0,6).join(', ')+'.':''):L(`${DB.count} skill, plugin và máy chủ MCP, cập nhật ${DB.updated}. Gõ việc bạn cần để lọc.`,`${DB.count} skills, plugins and MCP servers, updated ${DB.updated}. Type a task to filter.`);
  const term=ex[0]||tk.find(w=>/^[a-z0-9]+$/.test(w))||'';g('#alk').innerHTML=aiLinks(term);
  clearTimeout(timer);if(term&&term!=last&&tf!='skill'&&tf!='plugin')timer=setTimeout(()=>liveSearch(term),500);else if(!term){last='';g('#alive').innerHTML='';g('#alh').hidden=g('#aln').hidden=true}};
 const liveSearch=async term=>{last=term;g('#alh').hidden=g('#aln').hidden=false;const o=g('#alive');o.innerHTML=`<p class="note">${L('Đang tìm','Searching')} “${esc(term)}”…</p>`;
  try{live[term]??=await fetch('https://registry.modelcontextprotocol.io/v0/servers?version=latest&limit=12&search='+encodeURIComponent(term)).then(r=>{if(!r.ok)throw 0;return r.json()});if(last!=term)return;
   const xs=(live[term].servers||[]).map(({server:s})=>{const rm=(s.remotes||[])[0],pk=(s.packages||[])[0];return{n:s.title||s.name,d:s.description,t:['mcp'],p:['any'],by:s.name.split('/')[0],u:s.websiteUrl||(s.repository||{}).url||'',i:rm?rm.url:pk?(pk.registryType=='npm'?'npx -y '+pk.identifier:pk.registryType=='pypi'?'uvx '+pk.identifier:pk.registryType=='oci'?'docker run -i '+pk.identifier:pk.identifier):''}});
   o.innerHTML=xs.map(x=>aiCard(x,1)).join('')||`<p class="note">${L('MCP Registry không có kết quả cho','No MCP Registry results for')} “${esc(term)}”.</p>`}
  catch(e){if(last==term){delete live[term];o.innerHTML=`<p class="note">${L('Không kết nối được MCP Registry, thử lại sau.','Could not reach the MCP Registry, try again later.')}</p>`}}};
 const seg=(id,set)=>g(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;g(id).querySelectorAll('button').forEach(x=>x.classList.toggle('on',x==b));set(b.dataset.v);shown=24;run()};
 seg('#apf',v=>pf=v);seg('#atf',v=>tf=v);
 q.oninput=()=>{shown=24;run()};q.onkeydown=e=>{if(e.key=='Enter')run()};g('#ago').onclick=run;
 g('#aex').onclick=e=>{const b=e.target.closest('button');if(b){q.value=b.textContent;shown=24;run()}};
 g('#amore').onclick=()=>{shown+=24;run()};
 el.addEventListener('click',e=>{const b=e.target.closest('.aia button');if(b)copy(b.dataset.v)});
 fetch('/assets/ai-catalog.json?v='+ver).then(r=>r.json()).then(d=>{d.items.forEach(prep);DB=d;const p=new URLSearchParams(location.search).get('q');if(p)q.value=p;run()}).catch(()=>g('#ast').textContent=L('Không tải được danh mục, hãy tải lại trang.','Could not load the catalog, please reload.'))},
[L('Gõ việc bạn muốn AI làm, viết tiếng Việt bình thường, ví dụ “làm slide thuyết trình” hay “đọc hóa đơn PDF”.','Type the job you want AI to do in plain words, such as “make slides” or “read PDF invoices”.'),L('Lọc theo AI bạn dùng (Claude, ChatGPT, Codex, Antigravity) và theo loại: skill, plugin hay MCP.','Filter by the AI you use (Claude, ChatGPT, Codex, Antigravity) and by type: skill, plugin or MCP.'),L('Bấm Chép để lấy lệnh cài hoặc địa chỉ máy chủ MCP, bấm Chi tiết để mở trang gốc.','Press Copy for the install command or MCP server URL, or Details to open the source page.'),L('Chưa thấy? Xem kết quả trực tiếp từ MCP Registry và các kho khác ở cuối trang.','Nothing yet? See the live MCP Registry results and other directories at the bottom.')]);

T.sort((a,b)=>(PDF_FIRST.indexOf(a.id)+1||99)-(PDF_FIRST.indexOf(b.id)+1||99));
/* ---------- views (pure: also used by scripts/build.js) ---------- */
const byId=Object.fromEntries(T.map(t=>[t.id,t]));
const catOf=id=>CATS.find(c=>c.id==id);
const catUrl=c=>`${P}/${c.slug}/`;
const POPULAR=['pdf-sang-word','pdf-sang-excel','word-sang-pdf','excel-sang-pdf','dem-tu'];
const FMT={'pdf-sang-word':['PDF','DOCX'],'pdf-sang-excel':['PDF','XLSX'],'word-sang-pdf':['DOCX','PDF'],'excel-sang-pdf':['XLSX','PDF'],'pdf-sang-van-ban':['PDF','TXT'],'van-ban-sang-pdf':['TXT','PDF']};
const fmt=t=>FMT[t.id]?`<span class="fmt"><i class="f-${FMT[t.id][0]}">${FMT[t.id][0]}</i><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><i class="f-${FMT[t.id][1]}">${FMT[t.id][1]}</i></span>`:'';
const card=t=>`<a class="card k-${t.cat}" href="${url(t)}"><span class="ic">${ICON[t.cat]}</span><span class="cb"><b>${t.name}</b><span>${t.desc}</span></span>${fmt(t)}</a>`;
const LOGO=`<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="12" fill="#14161f"/><rect x="8" y="8" width="11" height="11" rx="3.5" fill="#c6f432"/><rect x="21" y="8" width="11" height="11" rx="5.5" fill="#ff5a5f"/><rect x="8" y="21" width="11" height="11" rx="5.5" fill="#3d5afe"/><rect x="21" y="21" width="11" height="11" rx="3.5" fill="#ffd23f"/></svg>`;
const GLOBE=`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 2.6 15.2 0 18M12 3c-2.6 2.8-2.6 15.2 0 18"/></svg>`;
// langs: [{lang,label,url}] for this page in every language
const header=(active,langs)=>`<header class="top"><div class="wrap bar">
<a class="logo" href="${P}/">${LOGO}<span>${BRAND}</span></a>
<div class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input id="q" type="text" placeholder="${L('Tìm công cụ…','Search tools…')}" autocomplete="off" aria-label="${L('Tìm công cụ','Search tools')}"><div class="sugg" id="sugg"></div></div>
<nav class="cats">${CATS.map(c=>`<a href="${catUrl(c)}" class="k-${c.id} ${c.id==active?'on':''}"><i></i>${c.nav||c.name}</a>`).join('')}</nav>
<details class="lang"><summary aria-label="${L('Đổi ngôn ngữ','Change language')}" title="${L('Ngôn ngữ','Language')}">${GLOBE}<span>${LANG.toUpperCase()}</span></summary><div class="menu">${langs.map(x=>`<a href="${x.url}" hreflang="${x.lang}" lang="${x.lang}" class="${x.lang==LANG?'on':''}"${x.lang==LANG?' aria-current="true"':''}><b>${x.lang.toUpperCase()}</b>${x.label}</a>`).join('')}</div></details>
</div></header>`;
const footer=()=>`<footer><div class="wrap">
<div class="fbrand"><a class="logo" href="${P}/">${LOGO}<span>${BRAND}</span></a><p>${L('Công cụ web miễn phí, chạy ngay trong trình duyệt của bạn. Tệp và dữ liệu bạn nhập không rời khỏi máy.','Free web tools that run right in your browser. Your files and what you type never leave your device.')}</p></div>
<div><b>${L('Nhóm công cụ','Categories')}</b>${CATS.map(c=>`<a href="${catUrl(c)}">${c.name}</a>`).join('')}</div>
<div><b>${L('Dùng nhiều','Popular')}</b>${POPULAR.map(i=>`<a href="${url(byId[i])}">${byId[i].name}</a>`).join('')}</div>
<div><b>${L('Về trang','About')}</b><a href="${P}/${L('gioi-thieu','about')}/">${L('Giới thiệu','About us')}</a><a href="${P}/${L('gioi-thieu','about')}/#privacy">${L('Quyền riêng tư','Privacy')}</a><a href="${P}/${L('gioi-thieu','about')}/#feedback">${L('Liên hệ và góp ý','Contact and feedback')}</a><a href="${P}/${L('gioi-thieu','about')}/#request">${L('Yêu cầu công cụ','Request a tool')}</a><a href="mailto:${EMAIL}">${EMAIL}</a></div>
</div><div class="wrap fine">© ${BRAND} | ${L('Làm tại Việt Nam','Made in Vietnam')}</div></footer><div class="toast" id="toast" role="status"></div>`;
const searchBox=()=>`<form class="bigsearch" onsubmit="return false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input id="q2" type="text" placeholder="${L('Bạn cần làm gì? Ví dụ: PDF sang Word','What do you need? e.g. PDF to Word')}" aria-label="${L('Tìm công cụ','Search tools')}"></form>`;
const bentoTile=(t,big)=>`<a class="tile k-${t.cat} ${big?'big':''}" href="${url(t)}">${fmt(t)||`<span class="ic">${ICON[t.cat]}</span>`}<b>${t.name}</b>${big?`<span>${t.desc}</span>`:''}<em>${L('Dùng ngay','Open')} →</em></a>`;
function homeHTML(cat){
 const list=cat?CATS.filter(c=>c.id==cat):CATS;
 const n=id=>T.filter(t=>t.cat==id).length;
 const hero=cat?`<section class="hero cat k-${cat}"><div class="wrap"><div class="crumb"><a href="${P}/">${L('Trang chủ','Home')}</a></div><h1>${catOf(cat).name}</h1><p class="sub">${catOf(cat).desc}. ${n(cat)} ${L('công cụ','tools')}.</p></div></section>`
 :`<section class="hero"><div class="wrap hgrid"><div class="hl"><span class="pill"><i></i>${L(`${T.length} công cụ miễn phí | không cần đăng ký`,`${T.length} free tools | no sign-up`)}</span><h1>${L('Mọi công cụ bạn cần, ngay trên trình duyệt.','Every tool you need, right in your browser.')}</h1><p class="sub">${L('Chuyển PDF sang Word, Excel và ngược lại, đếm từ, tạo mật khẩu, mã QR… Tệp của bạn không bao giờ bị tải lên máy chủ.','Convert PDF to Word, Excel and back, count words, make passwords, QR codes… Your files are never uploaded to a server.')}</p>${searchBox()}<div class="chips">${CATS.map(c=>`<a class="k-${c.id}" href="${catUrl(c)}"><i></i>${c.name}<small>${n(c.id)}</small></a>`).join('')}</div></div>
 <div class="bento">${PDF_FIRST.map((id,i)=>bentoTile(byId[id],i==0)).join('')}${bentoTile(byId['tao-ma-qr'])}${bentoTile(byId['dem-tu'])}</div></div></section>`;
 return `${hero}<div id="recent"></div>
 ${list.map(c=>`<section class="sec"><div class="wrap"><div class="sh"><h2><i class="dot k-${c.id}"></i>${cat?L('Tất cả công cụ','All tools'):c.name}</h2>${cat?'':`<a href="${catUrl(c)}">${L('Xem nhóm','View group')} →</a>`}</div><div class="grid">${T.filter(t=>t.cat==c.id).map(card).join('')}</div></div></section>`).join('')}
 ${cat?'':`<section class="why"><div class="wrap"><div><b>${L('Miễn phí','Free')}</b><span>${L('Dùng thoải mái, không giới hạn số lần.','Use as much as you like, no limits.')}</span></div><div><b>${L('Riêng tư','Private')}</b><span>${L('Tệp được xử lý ngay trên máy bạn, không tải lên đâu cả.','Files are processed on your device and never uploaded.')}</span></div><div><b>${L('Không đăng ký','No sign-up')}</b><span>${L('Mở trang là dùng được ngay, cả trên điện thoại.','Open a page and start, on your phone too.')}</span></div></div></section>`}`;
}
const aboutHTML=()=>`<section class="hero cat k-txt"><div class="wrap"><div class="crumb"><a href="${P}/">${L('Trang chủ','Home')}</a></div><h1>${L('Giới thiệu và liên hệ','About and contact')}</h1></div></section><div class="wrap prose-w"><p>${L('Tiệm Công Cụ là bộ công cụ web miễn phí. Mọi công cụ chạy hoàn toàn trên trình duyệt của bạn: văn bản, mật khẩu hay tệp PDF, Word, Excel bạn mở không được gửi lên máy chủ nào.','TiemTool is a free set of web tools. Every tool runs entirely in your browser: the text, passwords and PDF, Word or Excel files you open are never sent to any server.')}</p><h2 id="privacy">${L('Quyền riêng tư','Privacy')}</h2><p>${L('Trang lưu danh sách công cụ bạn vừa dùng ngay trên máy của bạn để tiện mở lại, và dùng Google Analytics để thống kê lượt truy cập. Các công cụ AI tải mô hình từ Hugging Face về máy bạn rồi chạy tại chỗ, ảnh và âm thanh của bạn không được gửi đi. Bạn có thể xóa danh sách và cookie bằng cách xóa dữ liệu trang web trong trình duyệt.','The site keeps a list of the tools you used recently on your own device, so you can reopen them, and uses Google Analytics to measure visits. The AI tools download their models from Hugging Face and run them on your device, so your images and audio are not sent anywhere. Clear your browser’s site data to remove the list and cookies.')}</p><h2 id="feedback">${L('Liên hệ và góp ý','Contact and feedback')}</h2><p>${L('Bạn thấy một bài viết chưa đúng, một công cụ chạy lỗi, hay có ý tưởng để trang tốt hơn? Hãy viết cho chúng tôi, mọi thư đều được đọc và trả lời.','Spotted a mistake in an article, a tool that misbehaves, or an idea to make the site better? Write to us: every message is read and answered.')}</p>
<div class="contact"><span class="ic">@</span><div><small>${L('Email liên hệ','Contact email')}</small><a href="mailto:${EMAIL}" id="ct-mail">${EMAIL}</a></div><div class="btns"><button id="ct-copy">${L('Sao chép email','Copy email')}</button><a class="btn pri" href="mailto:${EMAIL}?subject=${encodeURIComponent(L('[Góp ý] Tiệm Công Cụ','[Feedback] TiemTool'))}">${L('Gửi góp ý','Send feedback')}</a></div></div>
<h2 id="request">${L('Yêu cầu công cụ mới','Request a new tool')}</h2><p>${L('Cần một công cụ mà trang chưa có? Mô tả việc bạn muốn làm, chúng tôi sẽ cân nhắc làm nó. Những yêu cầu được nhiều người cần sẽ được ưu tiên.','Need a tool we don’t have yet? Describe what you want to do and we’ll look into building it. Requests that many people need go first.')}</p>
<form class="panel req" id="req" novalidate><div class="fl"><label for="rq-name">${L('Tên công cụ bạn cần','Tool you need')} *</label><input type="text" id="rq-name" maxlength="120" required placeholder="${L('Ví dụ: Gộp nhiều tệp PDF thành một','e.g. Merge several PDF files into one')}"></div>
<div class="fl"><label for="rq-desc">${L('Bạn muốn công cụ làm gì?','What should it do?')} *</label><textarea id="rq-desc" maxlength="3000" required placeholder="${L('Bạn đưa vào gì, muốn nhận lại gì, dùng vào việc gì…','What you put in, what you want back, what it’s for…')}"></textarea></div>
<div class="row"><div><label for="rq-ref">${L('Trang tương tự (nếu có)','Similar site (optional)')}</label><input type="url" id="rq-ref" placeholder="https://"></div><div><label for="rq-mail">${L('Email của bạn (để chúng tôi báo khi xong)','Your email (so we can tell you when it’s ready)')}</label><input type="email" id="rq-mail" autocomplete="email" placeholder="ban@email.com"></div></div>
<p class="note" id="rq-err" role="alert"></p>
<div class="btns"><button class="pri" type="submit">${L('Gửi yêu cầu','Send request')}</button><button type="button" id="rq-copy">${L('Sao chép nội dung','Copy request')}</button></div>
<p class="note">${L(`Nút Gửi mở ứng dụng email của bạn với nội dung đã điền sẵn, gửi tới ${EMAIL}. Nếu máy bạn chưa cài ứng dụng email, hãy bấm Sao chép nội dung rồi dán vào thư gửi tới địa chỉ trên. Email của bạn chỉ dùng để trả lời yêu cầu này.`,`Send opens your email app with everything filled in, addressed to ${EMAIL}. If no email app is set up, use Copy request and paste it into a message to that address. Your email is only used to reply to this request.`)}</p></form></div>`;
function bindContact(){
 const g=s=>document.getElementById(s);
 g('ct-copy').onclick=()=>copy(EMAIL);
 const f=g('req'),err=g('rq-err');
 const text=()=>{const n=g('rq-name').value.trim(),d=g('rq-desc').value.trim(),r=g('rq-ref').value.trim(),m=g('rq-mail').value.trim();
  if(!n||!d){err.textContent=L('Hãy điền tên công cụ và mô tả việc cần làm.','Please fill in the tool name and what it should do.');(n?g('rq-desc'):g('rq-name')).focus();return null}
  err.textContent='';
  return{subject:L('[Yêu cầu công cụ] ','[Tool request] ')+n,body:[L('Công cụ: ','Tool: ')+n,L('Mô tả:','Description:')+'\n'+d,r&&L('Trang tương tự: ','Similar site: ')+r,m&&L('Email liên hệ: ','Reply to: ')+m,L('Gửi từ trang: ','Sent from: ')+location.href].filter(Boolean).join('\n\n')}};
 f.onsubmit=e=>{e.preventDefault();const t=text();if(t)location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(t.body)}`};
 g('rq-copy').onclick=()=>{const t=text();if(t)copy(`${L('Gửi tới','To')}: ${EMAIL}\n${L('Tiêu đề','Subject')}: ${t.subject}\n\n${t.body}`)};
}
function toolHTML(t){
 const c=catOf(t.cat);
 return `<section class="hero tool k-${t.cat}"><div class="wrap"><div class="crumb"><a href="${P}/">${L('Trang chủ','Home')}</a><span>/</span><a href="${catUrl(c)}">${c.name}</a></div><div class="th"><span class="ic big">${ICON[t.cat]}</span><div><h1>${t.name}</h1><p class="sub">${t.desc}</p></div>${fmt(t)}</div></div></section><div class="wrap"><div class="panel k-${t.cat}" id="tool">${t.html}</div><div class="how"><div class="steps"><h2>${L('Cách dùng','How to use')}</h2><ol>${t.steps.map(s=>`<li>${s}</li>`).join('')}</ol></div><div><h2>${L('Công cụ liên quan','Related tools')}</h2><div class="side">${T.filter(x=>x.cat==t.cat&&x.id!=t.id).slice(0,4).map(card).join('')}</div></div></div></div>`;
}

/* ---------- browser ---------- */
if(typeof document!=='undefined'){
 const page=document.body.dataset.page||'';
 if(page=='about')bindContact();
 document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(b)copy(b.dataset.copy)});
 if(byId[page]){byId[page].bind($('#tool'));store.set('recent',[page,...store.get('recent',[]).filter(i=>i!=page)].slice(0,8))}
 const rc=$('#recent');if(rc){const rec=store.get('recent',[]).filter(i=>byId[i]);if(rec.length)rc.innerHTML=`<section class="recentw"><div class="wrap"><h2>${L('Bạn vừa dùng','Recently used')}</h2><div class="recent">${rec.map(i=>`<a href="${url(byId[i])}">${byId[i].name}</a>`).join('')}</div></div></section>`}
 const q=$('#q'),sg=$('#sugg');let sel=0,hits=[];
 const score=(t,s)=>{const hay=noAccent((t.name+' '+t.desc+' '+t.kw).toLowerCase());return s.split(/\s+/).filter(Boolean).every(w=>hay.includes(w))?(noAccent(t.name.toLowerCase()).includes(s)?2:1):0};
 q.oninput=()=>{const s=noAccent(q.value.trim().toLowerCase());if(!s){sg.style.display='none';return}hits=T.map(t=>[t,score(t,s)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).slice(0,7);sel=0;sg.innerHTML=hits.length?hits.map((t,i)=>`<a href="${url(t)}" class="${i?'':'sel'}">${t.name}<small>${catOf(t.cat).name}</small></a>`).join(''):`<a>${L('Không tìm thấy công cụ phù hợp','No matching tool')}</a>`;sg.style.display='block'};
 q.onkeydown=e=>{if(!hits.length)return;if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();sel=(sel+(e.key=='ArrowDown'?1:hits.length-1))%hits.length;[...sg.children].forEach((a,i)=>a.classList.toggle('sel',i==sel))}if(e.key=='Enter')location.href=url(hits[sel]);if(e.key=='Escape')sg.style.display='none'};
 document.addEventListener('click',e=>{if(!e.target.closest('.search'))sg.style.display='none';document.querySelectorAll('details.lang[open]').forEach(d=>{if(!d.contains(e.target))d.open=false})});
 document.addEventListener('keydown',e=>{if(e.key=='Escape')document.querySelectorAll('details.lang[open]').forEach(d=>{d.open=false;d.querySelector('summary').focus()})});
 const q2=$('#q2');if(q2)q2.oninput=()=>{q.value=q2.value;q.dispatchEvent(new Event('input'));q.focus()};
}
if(typeof module!=='undefined')module.exports={LANG,BRAND,EMAIL,T,CATS,byId,catOf,url,catUrl,header,footer,homeHTML,aboutHTML,toolHTML,esc};
}
