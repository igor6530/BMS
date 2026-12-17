(function(){
var history=[],MAX_POINTS=60;
var style=document.createElement('style');
style.textContent='#jk-dash{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#0f172a;color:#f8fafc;padding:14px;border-radius:16px;max-width:960px;margin:10px auto;box-shadow:0 10px 30px rgba(0,0,0,0.45);position:relative;z-index:9999}'+
'.jk-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}'+
'.jk-title{font-size:18px;font-weight:700;display:flex;align-items:center;gap:8px}'+
'.jk-btn{background:#1e293b;color:#cbd5e1;border:1px solid #334155;padding:6px 12px;border-radius:8px;cursor:pointer;font-size:12px}'+
'.jk-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:12px}'+
'.jk-card{background:#1e293b;border-radius:14px;padding:14px;border:1px solid #334155;transition:border-color .3s,box-shadow .3s}'+
'.jk-card-title{font-size:13px;color:#94a3b8;margin-bottom:10px;font-weight:700;text-transform:uppercase;letter-spacing:.5px}'+
'.val-pos{color:#22c55e!important}.val-neg{color:#ef4444!important}.val-zero{color:#94a3b8!important}'+
'.bg-pos{border-color:rgba(34,197,94,.65)!important;box-shadow:inset 0 0 24px rgba(34,197,94,.12)}'+
'.bg-neg{border-color:rgba(239,68,68,.65)!important;box-shadow:inset 0 0 24px rgba(239,68,68,.12)}'+
'.flow-box{display:flex;align-items:center;justify-content:space-between;margin:12px 0 4px;padding:10px;background:#0f172a;border-radius:12px}'+
'.flow-node{text-align:center;width:72px}.flow-icon{font-size:24px}.flow-label{font-size:11px;color:#94a3b8;margin-top:2px;font-weight:600}'+
'.flow-line{flex:1;height:5px;background:#334155;position:relative;margin:0 6px;border-radius:3px;overflow:hidden}'+
'.flow-dots{position:absolute;inset:0;background-size:20px 5px}'+
'@keyframes flowRight{from{background-position:0 0}to{background-position:40px 0}}'+
'@keyframes flowLeft{from{background-position:40px 0}to{background-position:0 0}}'+
'.anim-charge{background-image:linear-gradient(90deg,#22c55e 55%,transparent 55%);animation:flowRight .7s linear infinite}'+
'.anim-discharge{background-image:linear-gradient(90deg,#ef4444 55%,transparent 55%);animation:flowLeft .7s linear infinite}'+
'.big-num{font-size:30px;font-weight:800;line-height:1.1}.sub-num{font-size:16px;font-weight:700;margin-top:4px}'+
'.bat-row{display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid #283548;font-size:13px}.bat-row:last-child{border-bottom:none}'+
'.soc-bar{height:9px;background:#0f172a;border-radius:5px;overflow:hidden;margin:8px 0 10px}'+
'.soc-fill{height:100%;background:linear-gradient(90deg,#3b82f6,#22c55e);transition:width .5s}'+
'canvas{width:100%;height:120px;display:block;margin-top:6px}';
document.head.appendChild(style);
var cardsHtml='';
for(var i=1;i<=3;i++){
var extra=(i===3)?' (\u041e\u043a\u0440\u0435\u043c\u0430)':'';
cardsHtml+='<div class="jk-card" id="card-b'+i+'"><div class="jk-card-title" style="display:flex;justify-content:space-between"><span>\uD83D\uDD0B \u0411\u0430\u0442\u0430\u0440\u0435\u044f '+i+extra+'</span><span id="v-'+i+'B" style="color:#f8fafc;font-size:15px">--%</span></div><div class="soc-bar"><div class="soc-fill" id="bar-'+i+'" style="width:0%"></div></div><div class="bat-row"><span>\u041d\u0430\u043f\u0440\u0443\u0433\u0430</span><strong id="v-'+i+'C">-- V</strong></div><div class="bat-row"><span>\u0421\u0442\u0440\u0443\u043c</span><strong id="v-'+i+'D">-- A</strong></div><div class="bat-row"><span>\u041f\u043e\u0442\u0443\u0436\u043d\u0456\u0441\u0442\u044c</span><strong id="v-'+i+'E">-- W</strong></div><div class="bat-row"><span>\u0420\u043e\u0437\u0431\u0430\u043b\u0430\u043d\u0441</span><strong id="v-'+i+'F">-- V</strong></div><div class="bat-row"><span>\u041a\u043e\u043c\u0456\u0440\u043a\u0438 (\u043c\u0456\u043d/\u043c\u0430\u043a\u0441)</span><span><strong id="v-'+i+'G">--</strong> / <strong id="v-'+i+'H">--</strong></span></div><div class="bat-row"><span>\u0422\u0435\u043c\u043f\u0435\u0440\u0430\u0442\u0443\u0440\u0430</span><strong id="v-'+i+'I">-- \u00B0C</strong></div></div>';
}
var dash=document.createElement('div');
dash.id='jk-dash';
dash.innerHTML='<div class="jk-header"><div class="jk-title">\u26A1 \u041c\u043e\u043d\u0456\u0442\u043e\u0440 JK BMS <span id="jk-status" style="font-size:12px;color:#22c55e">\u25CF \u041e\u043d\u043b\u0430\u0439\u043d</span></div><button class="jk-btn" id="toggle-raw">\u0421\u0445\u043e\u0432\u0430\u0442\u0438 \u0441\u043f\u0438\u0441\u043e\u043a</button></div><div class="jk-grid"><div class="jk-card" id="card-main"><div class="jk-card-title">\u26A1 \u0420\u0430\u0437\u043e\u043c: \u0411\u0430\u0442\u0430\u0440\u0435\u044f 1 + 2</div><div style="display:flex;align-items:center;justify-content:space-between"><div><div class="big-num" id="v-12C">-- W</div><div class="sub-num" id="v-12B">-- A</div></div><svg width="88" height="88" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" stroke="#0f172a" stroke-width="10" fill="none"/><circle id="arc-soc" cx="50" cy="50" r="40" stroke="#22c55e" stroke-width="10" fill="none" stroke-dasharray="251.2" stroke-dashoffset="251.2" stroke-linecap="round" transform="rotate(-90 50 50)"/><text id="t-12A" x="50" y="55" text-anchor="middle" fill="#f8fafc" font-size="18" font-weight="bold">--%</text></svg></div><div class="flow-box"><div class="flow-node"><div class="flow-icon">\u2600\uFE0F\uD83D\uDD0C</div><div class="flow-label">\u0417\u0430\u0440\u044f\u0434</div></div><div class="flow-line"><div class="flow-dots" id="flow-in"></div></div><div class="flow-node"><div class="flow-icon">\uD83D\uDD0B</div><div class="flow-label" id="flow-mode">\u041e\u0447\u0456\u043a\u0443\u0432\u0430\u043d\u043d\u044f</div></div><div class="flow-line"><div class="flow-dots" id="flow-out"></div></div><div class="flow-node"><div class="flow-icon">\uD83C\uDFE0</div><div class="flow-label">\u0414\u0456\u043c</div></div></div></div><div class="jk-card"><div class="jk-card-title">\uD83D\uDCC8 \u0413\u0440\u0430\u0444\u0456\u043a \u043f\u043e\u0442\u0443\u0436\u043d\u043e\u0441\u0442\u0456 (W)</div><canvas id="pwr-chart" width="340" height="120"></canvas></div></div><div class="jk-grid" style="margin-top:12px">'+cardsHtml+'</div>';
function mount(){
if(!document.body){setTimeout(mount,50);return}
if(!document.getElementById('jk-dash')){document.body.insertBefore(dash,document.body.firstChild)}
var appRoot=document.querySelector('esp-app'),hidden=false;
document.getElementById('toggle-raw').onclick=function(e){hidden=!hidden;if(appRoot)appRoot.style.display=hidden?'none':'block';e.target.textContent=hidden?'\u041f\u043e\u043a\u0430\u0437\u0430\u0442\u0438 \u0441\u043f\u0438\u0441\u043e\u043a':'\u0421\u0445\u043e\u0432\u0430\u0442\u0438 \u0441\u043f\u0438\u0441\u043e\u043a'};
}
mount();
function colorClass(val){return val>0.05?'val-pos':(val<-0.05?'val-neg':'val-zero')}
function drawChart(){
var c=document.getElementById('pwr-chart');if(!c||history.length<2)return;
var ctx=c.getContext('2d'),w=c.width,h=c.height;ctx.clearRect(0,0,w,h);
var maxAbs=100;for(var j=0;j<history.length;j++){if(Math.abs(history[j])>maxAbs)maxAbs=Math.abs(history[j])}
var midY=h/2;ctx.strokeStyle='#334155';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,midY);ctx.lineTo(w,midY);ctx.stroke();
ctx.lineWidth=2.5;ctx.beginPath();
for(var idx=0;idx<history.length;idx++){var x=(idx/(MAX_POINTS-1))*w,y=midY-(history[idx]/maxAbs)*(midY-8);if(idx===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}
var last=history[history.length-1];ctx.strokeStyle=last>0?'#22c55e':(last<0?'#ef4444':'#64748b');ctx.stroke();
}
function updateUI(name,value,stateText){
if(!name)return;var code=name.split(' ')[0],el=document.getElementById('v-'+code);
if(el){
el.textContent=stateText;
if(['12B','12C','1D','1E','2D','2E','3D','3E'].indexOf(code)!==-1){el.className=(code==='12C'?'big-num ':(code==='12B'?'sub-num ':''))+colorClass(value)}
if(['1F','2F','3F'].indexOf(code)!==-1){el.style.color=value>0.02?'#ef4444':(value>0.01?'#eab308':'#22c55e')}
}
if(['1B','2B','3B'].indexOf(code)!==-1&&!isNaN(value)){var bar=document.getElementById('bar-'+code[0]);if(bar)bar.style.width=Math.min(100,Math.max(0,value))+'%'}
if(code==='12A'&&!isNaN(value)){
var arc=document.getElementById('arc-soc'),txt=document.getElementById('t-12A');
if(arc&&txt){arc.style.strokeDashoffset=251.2-(251.2*Math.min(100,Math.max(0,value)))/100;arc.style.stroke=value<25?'#ef4444':(value<50?'#eab308':'#22c55e');txt.textContent=value.toFixed(0)+'%'}
}
if(code==='12C'&&!isNaN(value)){
var card=document.getElementById('card-main'),fIn=document.getElementById('flow-in'),fOut=document.getElementById('flow-out'),fMode=document.getElementById('flow-mode');
if(card&&fIn&&fOut&&fMode){
card.classList.remove('bg-pos','bg-neg');fIn.className='flow-dots';fOut.className='flow-dots';
if(value>5){card.classList.add('bg-pos');fIn.classList.add('anim-charge');fMode.textContent='\u0417\u0430\u0440\u044f\u0434';fMode.style.color='#22c55e'}
else if(value<-5){card.classList.add('bg-neg');fOut.classList.add('anim-discharge');fMode.textContent='\u0420\u043e\u0437\u0440\u044f\u0434';fMode.style.color='#ef4444'}
else{fMode.textContent='\u041e\u0447\u0456\u043a\u0443\u0432\u0430\u043d\u043d\u044f';fMode.style.color='#94a3b8'}
}
history.push(value);if(history.length>MAX_POINTS)history.shift();drawChart();
}
}
function connectEvents(){
var statusEl=document.getElementById('jk-status'),es=new EventSource('/events');
es.onopen=function(){if(statusEl){statusEl.textContent='\u25CF \u041e\u043d\u043b\u0430\u0439\u043d';statusEl.style.color='#22c55e'}};
es.addEventListener('state',function(e){try{var data=JSON.parse(e.data);updateUI(data.name,parseFloat(data.value),data.state)}catch(err){}});
es.onerror=function(){if(statusEl){statusEl.textContent='\u25CF \u041f\u0435\u0440\u0435\u043f\u0456\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u043d\u044f...';statusEl.style.color='#ef4444'}};
}
connectEvents();
})();
