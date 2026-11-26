const CATS={Rent:30,Food:15,Transport:10,Entertainment:8,Utilities:8,Shopping:8,Other:6};
let ex=[{c:"Rent",a:9000},{c:"Food",a:5200},{c:"Transport",a:1800},{c:"Entertainment",a:3000},{c:"Utilities",a:1500},{c:"Shopping",a:2600}];
const $=id=>document.getElementById(id),fmt=n=>"₹"+Math.round(n).toLocaleString("en-IN");
$("cat").innerHTML=Object.keys(CATS).map(c=>`<option>${c}</option>`).join("");
function render(){
 const inc=Math.max(0,+$("inc").value||0),tot=ex.reduce((s,e)=>s+e.a,0),sav=inc-tot;
 $("sp").textContent=fmt(tot);$("sv").textContent=fmt(sav);$("sr").textContent=inc?Math.round(sav/inc*100)+"%":"-";
 let worst=null,gap=0;
 $("bars").innerHTML=Object.keys(CATS).map(c=>{
  const s=ex.filter(e=>e.c===c).reduce((t,e)=>t+e.a,0),lim=inc*CATS[c]/100,over=s>lim&&inc>0;
  if(over&&s-lim>gap){gap=s-lim;worst=c}
  const mx=Math.max(s,lim,1);
  return `<div class="bar ${over?"over":""}"><div class="t"><span>${c}</span><span>${fmt(s)} of ${fmt(lim)}</span></div><div class="track"><div class="fill" style="width:${Math.min(100,s/mx*100)}%"></div><div class="mark" style="left:${lim/mx*100}%"></div></div></div>`}).join("");
 $("chips").innerHTML=ex.map((e,i)=>`<span>${e.c} ${fmt(e.a)} <button class="ghost" aria-label="Remove ${e.c} ${e.a}" onclick="ex.splice(${i},1);render()">✕</button></span>`).join("");
 const t=$("tip");
 if(!inc){t.className="";t.textContent="Enter your monthly income to see a budget check."}
 else if(sav<0){t.className="warn";t.textContent=`You are spending ${fmt(-sav)} more than you earn. Start with ${worst||"your largest category"}.`}
 else if(worst){t.className="warn";t.textContent=`${worst} is ${fmt(gap)} over its recommended limit. Cutting it would raise your savings to ${fmt(sav+gap)}.`}
 else if(sav/inc<.2){t.className="";t.textContent="Every category is within its limit, but you are saving under 20%. Try trimming small costs."}
 else{t.className="";t.textContent="Nice. All categories are within their limits and you save 20% or more. Keep 3 to 6 months of expenses as an emergency fund."}
}
$("add").onclick=()=>{const a=+$("amt").value;
 if(!(a>0)){$("err").textContent="Enter an amount greater than 0.";return}
 $("err").textContent="";ex.push({c:$("cat").value,a});$("amt").value="";render()};
$("inc").oninput=render;render();
