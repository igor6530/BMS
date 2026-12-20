(function(){
var vp=document.querySelector('meta[name="viewport"]');
if(!vp){vp=document.createElement('meta');vp.name='viewport';document.head.appendChild(vp)}
vp.content='width=device-width, initial-scale=1.0, maximum-scale=1.0';
var cache={};
try{cache=JSON.parse(localStorage.getItem('jk_cache')||'{}')}catch(e){}
var style=document.createElement('style');
style.textContent='#jk-dash{font-family:-apple-system,sans-serif;background:#0f172a;color:#f8fafc;padding:12px;border-radius:16px;max-width:960px;margin:8px auto;box-shadow:0 10px 30px rgba(0,0,0,.45)}'+
'.jk-hdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}'+
'.jk-ttl{font-size:19px;font-weight:800;display:flex;align-items:center;gap:8px}'+
'.jk-btn{background:#1e293b;color:#cbd5e1;border:1px solid #334155;padding:7px 12px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600}'+
'.jk-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:12px}'+
'.jk-card{background:#1e293b;border-radius:14px;padding:15px;border:2px solid #334155;transition:.3s}'+
'.jk-ct{font-size:13px;color:#94a3b8;margin-bottom:10px;font-weight:800;text-transform:uppercase;display:flex;justify-content:space-between;align-items:center;gap:6px}'+
'.v-pos{color:#22c55e!important}.v-neg{color:#ef4444!important}.v-z{color:#94a3b8!important}'+
'.bg-pos{border-color:#22c55e!important;box-shadow:inset 0 0 28px rgba(34,197,94,.25)}'+
'.bg-neg{border-color:#ef4444!important;box-shadow:inset 0 0 28px rgba(239,68,68,.25)}'+
'.fl-box{display:flex;align-items:center;justify-content:space-between;margin:12px 0 8px;padding:10px;background:#0f172a;border-radius:12px}'+
'.fl-nd{text-align:center;width:72px}.fl-ic{font-size:24px}.fl-lb{font-size:12px;color:#94a3b8;margin-top:2px;font-weight:600}'+
'.fl-ln{flex:1;height:6px;background:#334155;position:relative;margin:0 6px;border-radius:3px;overflow:hidden}'+
'.fl-dt{position:absolute;inset:0;background-size:20px 6px}'+
'@keyframes flR{from{background-position:0 0}to{background-position:40px 0}}'+
'@keyframes flL{from{background-position:40px 0}to{background-position:0 0}}'+
'.a-chg{background-image:linear-gradient(90deg,#22c55e 55%,transparent 55%);animation:flR .7s linear infinite}'+
'.a-dis{background-image:linear-gradient(90deg,#ef4444 55%,transparent 55%);animation:flL .7s linear infinite}'+
'.big-n{font-size:32px;font-weight:800}.sub-n{font-size:18px;font-weight:700;margin-top:4px}'+
'.b-row{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #283548;font-size:15px}.b-row:last-child{border-bottom:none}'+
'.s-bar{height:10px;background:#0f172a;border-radius:5px;overflow:hidden;margin:8px 0 10px}'+
'.s-fil{height:100%;background:linear-gradient(90deg,#3b82f6,#22c55e);transition:width .5s}';
document.head.appendChild(style);
var cards='';
for(var i=1;i<=3;i++){
var ex=(i==3)?' (\u041e\u043a\u0440\u0435\u043c\u0430)':'';
var whId=(i==1)?'v-1J':(i==2?'v-2K':'v-3J');
var capMax=(i==3)?'5324.8':'1536';
cards+='<div class="jk-card" id="cb'+i+'">'+
'<div class="jk-ct"><span style="white-space:nowrap">\uD83D\uDD0B \u0411\u0430\u0442\u0430\u0440\u0435\u044f '+i+ex+'</span><span id="sb'+i+'" style="font-size:11px;white-space:nowrap">\u041e\u0447\u0456\u043a\u0443\u0432\u0430\u043d\u043d\u044f</span><span id="v-'+i+'B" style="color:#f8fafc;font-size:16px;white-space:nowrap">--%</span></div>'+
'<div class="s-bar"><div class="s-fil" id="bar-'+i+'" style="width:0%"></div></div>'+
'<div class="b-row"><span>\u0417\u0430\u043f\u0430\u0441 \u0435\u043d\u0435\u0440\u0433\u0456\u0457</span><strong><span id="'+whId+'">--</span> / '+capMax+' \u0412\u0442\u00B7\u0433\u043e\u0434</strong></div>'+
'<div class="b-row"><span>\u041d\u0430\u043f\u0440\u0443\u0433\u0430</span><strong id="v-'+i+'C">-- V</strong></div>'+
'<div class="b-row"><span>\u0421\u0442\u0440\u0443\u043c</span><strong id="v-'+i+'D">-- A</strong></div>'+
'<div class="b-row"><span>\u041f\u043e\u0442\u0443\u0436\u043d\u0456\u0441\u0442\u044c</span><strong id="v-'+i+'E">-- W</strong></div>'+
'<div class="b-row"><span>\u0420\u043e\u0437\u0431\u0430\u043b\u0430\u043d\u0441</span><strong id="v-'+i+'F">-- V</strong></div>'+
'<div class="b-row"><span>\u041a\u043e\u043c\u0456\u0440\u043a\u0438</span><span><strong id="v-'+i+'G">--</strong> / <strong id="v-'+i+'H">--</strong></span></div>'+
'<div class="b-row"><span>\u0422\u0435\u043c\u043f\u0435\u0440\u0430\u0442\u0443\u0440\u0430</span><strong id="v-'+i+'I">-- \u00B0C</strong></div></div>';
}

function makeMainCard(idPrefix,title,pwrId,curId,arcId,socTxtId,flInId,flOutId,flMdId,whId,capMax,timeId){
return '<div class="jk-card" id="'+idPrefix+'">'+
'<div class="jk-ct"><span>'+title+'</span></div>'+
'<div style="display:flex;align-items:center;justify-content:space-between">'+
'<div><div class="big-n" id="'+pwrId+'">-- W</div><div class="sub-n" id="'+curId+'">-- A</div></div>'+
'<svg width="92" height="92" viewBox="0 0 100 100">'+
'<circle cx="50" cy="50" r="40" stroke="#0f172a" stroke-width="10" fill="none"/>'+
'<circle id="'+arcId+'" cx="50" cy="50" r="40" stroke="#22c55e" stroke-width="10" fill="none" stroke-dasharray="251.2" stroke-dashoffset="251.2" stroke-linecap="round" transform="rotate(-90 50 50)"/>'+
'<text id="'+socTxtId+'" x="50" y="55" text-anchor="middle" fill="#f8fafc" font-size="18" font-weight="bold">--%</text>'+
'</svg></div>'+
'<div class="fl-box">'+
'<div class="fl-nd"><div class="fl-ic">\u2600\uFE0F\uD83D\uDD0C</div><div class="fl-lb">\u0417\u0430\u0440\u044f\u0434</div></div>'+
'<div class="fl-ln"><div class="fl-dt" id="'+flInId+'"></div></div>'+
'<div class="fl-nd"><div class="fl-ic">\uD83D\uDD0B</div><div class="fl-lb" id="'+flMdId+'">\u041e\u0447\u0456\u043a\u0443\u0432\u0430\u043d\u043d\u044f</div></div>'+
'<div class="fl-ln"><div class="fl-dt" id="'+flOutId+'"></div></div>'+
'<div class="fl-nd"><div class="fl-ic">\uD83C\uDFE0</div><div class="fl-lb">\u0414\u0456\u043c</div></div>'+
'</div>'+
'<div class="b-row"><span>\u0417\u0430\u043f\u0430\u0441 \u0435\u043d\u0435\u0440\u0433\u0456\u0457</span><strong><span id="'+whId+'">--</span> / '+capMax+' \u0412\u0442\u00B7\u0433\u043e\u0434</strong></div>'+
'<div class="b-row"><span>\u0410\u0432\u0442\u043e\u043d\u043e\u043c\u043d\u0456\u0441\u0442\u044c</span><strong id="'+timeId+'" style="color:#38bdf8">--</strong></div>'+
'</div>';
}

var topCard12=makeMainCard('c-main','\u26A1 \u0420\u0430\u0437\u043e\u043c: \u0411\u0430\u0442\u0430\u0440\u0435\u044f 1 + 2','v-12C','v-12B','arc-s','t-12A','fl-in','fl-out','fl-md','v-12D','3072','v-12E');
var topCard3=makeMainCard('c-main3','\u26A1 \u0411\u0430\u0442\u0430\u0440\u0435\u044f 3 (\u041e\u043a\u0440\u0435\u043c\u0430)','v-3E-top','v-3D-top','arc-s3','t-3B','fl-in3','fl-out3','fl-md3','v-3J-top','5324.8','v-3K');

var dash=document.createElement('div');dash.id='jk-dash';
dash.innerHTML='<div class="jk-hdr"><div class="jk-ttl">\u26A1 \u041c\u043e\u043d\u0456\u0442\u043e\u0440 JK BMS <span id="jk-st" style="font-size:12px;color:#22c55e">\u25CF \u041e\u043d\u043b\u0430\u0439\u043d</span></div><button class="jk-btn" id="tg-raw">\u0421\u0445\u043e\u0432\u0430\u0442\u0438 \u0441\u043f\u0438\u0441\u043e\u043a</button></div>'+
'<div class="jk-grid">'+topCard12+topCard3+'</div>'+
'<div class="jk-grid" style="margin-top:12px">'+cards+'</div>';
var hid=false,restored=false;
function mount(){
if(!document.body||document.getElementById('jk-dash'))return;
document.body.insertBefore(dash,document.body.firstChild);
document.getElementById('tg-raw').onclick=function(e){hid=!hid;var k=document.body.children;for(var j=0;j<k.length;j++){if(k[j].id!='jk-dash')k[j].style.display=hid?'none':''}e.target.textContent=hid?'\u041f\u043e\u043a\u0430\u0437\u0430\u0442\u0438 \u0441\u043f\u0438\u0441\u043e\u043a':'\u0421\u0445\u043e\u0432\u0430\u0442\u0438 \u0441\u043f\u0438\u0441\u043e\u043a'};
if(!restored){restored=true;for(var key in cache){upd(key,parseFloat(cache[key]),cache[key],true)}}
}
setInterval(mount,500);

function cCls(v){return v>0.05?'v-pos':(v<-0.05?'v-neg':'v-z')}

function setCircle(arcId,txtId,v){
var a=document.getElementById(arcId),t=document.getElementById(txtId);
if(a&&t){
a.style.strokeDashoffset=251.2-(251.2*Math.min(100,Math.max(0,v)))/100;
a.style.stroke=v<25?'#ef4444':(v<50?'#eab308':'#22c55e');
t.textContent=v.toFixed(0)+'%';
}
}

function setFlow(cardId,inId,outId,mdId,v){
var cm=document.getElementById(cardId),fi=document.getElementById(inId),fo=document.getElementById(outId),fm=document.getElementById(mdId);
if(cm&&fi&&fo&&fm){
cm.classList.remove('bg-pos','bg-neg');fi.className='fl-dt';fo.className='fl-dt';
if(v>5){cm.classList.add('bg-pos');fi.classList.add('a-chg');fm.textContent='\u0417\u0430\u0440\u044f\u0434';fm.style.color='#22c55e'}
else if(v<-5){cm.classList.add('bg-neg');fo.classList.add('a-dis');fm.textContent='\u0420\u043e\u0437\u0440\u044f\u0434';fm.style.color='#ef4444'}
else{fm.textContent='\u041e\u0447\u0456\u043a\u0443\u0432\u0430\u043d\u043d\u044f';fm.style.color='#94a3b8'}
}
}

function upd(cd,v,st,fromCache){
if(!st||st=='NA')return;
if(!fromCache){cache[cd]=st;try{localStorage.setItem('jk_cache',JSON.stringify(cache))}catch(e){}}

if(['12D','1J','2K','3J'].indexOf(cd)!=-1){
var numStr=isNaN(v)?st:Math.round(v).toString();
var wEl=document.getElementById('v-'+cd);if(wEl)wEl.textContent=numStr;
if(cd=='3J'){var wTop=document.getElementById('v-3J-top');if(wTop)wTop.textContent=numStr}
return;
}

var el=document.getElementById('v-'+cd);
if(el){
el.textContent=st;
if(['12B','12C','1D','1E','2D','2E','3D','3E'].indexOf(cd)!=-1&&!isNaN(v))el.className=(cd=='12C'?'big-n ':(cd=='12B'?'sub-n ':''))+cCls(v);
if(['1F','2F','3F'].indexOf(cd)!=-1&&!isNaN(v))el.style.color=v>0.02?'#ef4444':(v>0.01?'#eab308':'#22c55e');
}

if(cd=='3E'){var p3t=document.getElementById('v-3E-top');if(p3t){p3t.textContent=st;if(!isNaN(v))p3t.className='big-n '+cCls(v)}}
if(cd=='3D'){var c3t=document.getElementById('v-3D-top');if(c3t){c3t.textContent=st;if(!isNaN(v))c3t.className='sub-n '+cCls(v)}}

if(['1B','2B','3B'].indexOf(cd)!=-1&&!isNaN(v)){
var b=document.getElementById('bar-'+cd.charAt(0));if(b)b.style.width=Math.min(100,Math.max(0,v))+'%';
if(cd=='3B')setCircle('arc-s3','t-3B',v);
}

if(['1E','2E','3E'].indexOf(cd)!=-1&&!isNaN(v)){
var bc=document.getElementById('cb'+cd.charAt(0)),bs=document.getElementById('sb'+cd.charAt(0));
if(bc&&bs){bc.classList.remove('bg-pos','bg-neg');if(v>5){bc.classList.add('bg-pos');bs.textContent='\u26A1 \u0417\u0430\u0440\u044f\u0434';bs.style.color='#22c55e'}else if(v<-5){bc.classList.add('bg-neg');bs.textContent='\uD83D\uDD3B \u0420\u043e\u0437\u0440\u044f\u0434';bs.style.color='#ef4444'}else{bs.textContent='\u041e\u0447\u0456\u043a\u0443\u0432\u0430\u043d\u043d\u044f';bs.style.color='#94a3b8'}}
if(cd=='3E')setFlow('c-main3','fl-in3','fl-out3','fl-md3',v);
}

if(cd=='12A'&&!isNaN(v))setCircle('arc-s','t-12A',v);
if(cd=='12C'&&!isNaN(v))setFlow('c-main','fl-in','fl-out','fl-md',v);
}

function startES(){
var stEl=document.getElementById('jk-st'),es=new EventSource('/events');
es.onopen=function(){if(stEl){stEl.textContent='\u25CF \u041e\u043d\u043b\u0430\u0439\u043d';stEl.style.color='#22c55e'}};
es.addEventListener('state',function(e){
try{
var d=JSON.parse(e.data),cd='';
if(d.name)cd=d.name.split(' ').shift();
else if(d.id){var m=d.id.match(/(?:sensor|text_sensor)-(12[a-e]|[1-3][b-k])/i);if(m)cd=m.toUpperCase()}
if(cd)upd(cd,parseFloat(d.value),d.state,false);
}catch(err){}
});
es.onerror=function(){if(stEl){stEl.textContent='\u25CF \u041f\u0435\u0440\u0435\u043f\u0456\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u043d\u044f...';stEl.style.color='#ef4444'}es.close();setTimeout(startES,2500)};
}
startES();
})();
