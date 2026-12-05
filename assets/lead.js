/* The lead and classmates, drawn in code from the "look" colours in profile.js. No painting needed.
   leadInner(look,laugh) = SVG markup in a 100x100 space. LeadRig = mouth, blink and arm movement. */
(function(){
"use strict";
var INK='stroke="#05080f" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
function safe(c,d){return /^#[0-9a-f]{3,8}$/i.test(c||"")?c:d}
function leadInner(look,laugh){
  look=look||{};
  var skin=safe(look.skin,"#f1bf98"),hair=safe(look.hair,"#3a1f16"),top=safe(look.hoodie,"#7b4fd0"),acc=safe(look.accent,"#ffd45a"),style=look.hairStyle||"long";
  var back="",front='<path d="M28 40C25 18 38 10 51 10c15 0 25 9 22 31-5-9-9-14-12-18-7 9-19 14-33 17z" fill="'+hair+'" '+INK+'/>';
  if(style==="long")back='<path d="M25 42C22 15 38 7 50 7s30 8 26 36c-2 14 2 25 8 33-8 5-16 3-20-3H36c-4 6-12 8-20 3 7-8 11-19 9-34z" fill="'+hair+'" '+INK+'/>';
  if(style==="bun")back='<circle cx="50" cy="9" r="9" fill="'+hair+'" '+INK+'/><path d="M26 46C22 20 36 12 50 12s28 8 24 34z" fill="'+hair+'" '+INK+'/><path d="M43 13q7 5 15 0" fill="none" stroke="'+acc+'" stroke-width="3.4" stroke-linecap="round"/>';
  if(style==="short")back='<path d="M26 54C20 24 34 9 50 9s30 14 24 45q-6 3-9-3H35q-3 6-9 3z" fill="'+hair+'" '+INK+'/>';
  if(style==="ponytail")back='<path d="M66 23c20-5 25 14 20 25s-3 17 3 22c-12-1-20-9-15-23 2-7-2-13-9-11z" fill="'+hair+'" '+INK+'/><path d="M71 26l3 9" fill="none" stroke="'+acc+'" stroke-width="4" stroke-linecap="round"/><path d="M26 48C20 25 34 10 50 10s29 15 25 38z" fill="'+hair+'" '+INK+'/>';
  function arm(side){var m=side<0?"":' transform="matrix(-1 0 0 1 100 0)"';
    return '<g'+m+'><g data-arm="'+(side<0?"l":"r")+'"><path d="M27 72Q17 84 24 93q5 4 10-1l3-9-8 2q-3-2 0-8z" fill="'+top+'" '+INK+'/><path d="M30 84q-1-8 4-8 2 0 2 3 3-3 5 0 1 3-3 6-3 4-8 3z" fill="'+skin+'" '+INK+'/></g></g>'}
  var eyes=laugh?'<path d="M36 41q5-6 10 0M54 41q5-6 10 0" fill="none" stroke="#05080f" stroke-width="2.4" stroke-linecap="round"/>':
    [41,59].map(function(x){return '<ellipse cx="'+x+'" cy="41" rx="6.2" ry="6.8" fill="#fff" '+INK+'/><circle cx="'+x+'" cy="42" r="4.4" fill="#4a2c1c"/><circle cx="'+x+'" cy="42" r="2.3" fill="#05080f"/><circle cx="'+(x+1.8)+'" cy="39.8" r="1.5" fill="#fff"/>'+
      '<ellipse data-lid="1" cx="'+x+'" cy="41" rx="6.6" ry="7.2" fill="'+skin+'" stroke="#05080f" stroke-width="1" visibility="hidden"/>'}).join("")+
      '<ellipse data-glow="1" cx="41" cy="41" rx="7" ry="6" fill="#5ff0ff" opacity="0"/><ellipse data-glow="1" cx="59" cy="41" rx="7" ry="6" fill="#5ff0ff" opacity="0"/>';
  var mouth=laugh?'<path d="M42 54q8 2 16 0-2 9-8 9t-8-9z" fill="#5a1620" '+INK+'/><path d="M43.5 55q6.5 1.6 13 0l-1 2.4q-5.5 1.2-11 0z" fill="#fff"/>':
    '<path data-rest="1" d="M43 55q7 6 14 0" fill="none" stroke="#8a3a34" stroke-width="2" stroke-linecap="round"/><ellipse data-open="1" cx="50" cy="57" rx="5" ry="4" fill="#5a1620" '+INK+' style="display:none"/>';
  return back+
    '<path d="M21 101c1-24 12-33 29-33s28 9 29 33z" fill="'+top+'" '+INK+'/>'+
    '<path d="M44 59h12v11q-6 6-12 0z" fill="'+skin+'" '+INK+'/>'+
    '<path d="M38 70q12 14 24 0" fill="none" '+INK+'/><path d="M44 77v12M56 77v12" fill="none" stroke="'+acc+'" stroke-width="1.8" stroke-linecap="round"/>'+
    '<ellipse cx="28" cy="43" rx="4" ry="5" fill="'+skin+'" '+INK+'/><ellipse cx="72" cy="43" rx="4" ry="5" fill="'+skin+'" '+INK+'/><circle cx="28" cy="49" r="1.7" fill="'+acc+'"/><circle cx="72" cy="49" r="1.7" fill="'+acc+'"/>'+
    '<path d="M29 36c0-15 9-22 21-22s21 7 21 22c0 18-9 30-21 30S29 54 29 36z" fill="'+skin+'" '+INK+'/>'+
    front+
    '<path d="M35 32q6-3 11-.5M54 31.500q5-2.5 11 .5" fill="none" stroke="'+hair+'" stroke-width="1.8" stroke-linecap="round"/>'+
    eyes+
    '<path d="M49 49q1 2 3 0" fill="none" stroke="#b9765a" stroke-width="1.3" stroke-linecap="round"/><ellipse cx="35" cy="51" rx="3.600" ry="2" fill="#ef7d7d" opacity=".35"/><ellipse cx="65" cy="51" rx="3.600" ry="2" fill="#ef7d7d" opacity=".35"/>'+
    (look.glasses?'<g fill="rgba(200,230,255,.18)" stroke="#05080f" stroke-width="1.5"><circle cx="41" cy="41" r="8.4"/><circle cx="59" cy="41" r="8.4"/><path d="M49.400 40h1.200" fill="none"/></g>':'')+
    (look.beard?'<path d="M33 47q3 14 17 17 14-3 17-17l-3 10-8 6H44l-8-6z" fill="'+hair+'" opacity=".85"/><path d="M41 52q5-5 9-1 4-4 9 1l-4 2-5-1-5 1z" fill="'+hair+'"/>':'')+
    mouth+arm(-1)+arm(1);
}
function leadSvg(look){return '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet">'+leadInner(look)+'</svg>'}
function leadSrc(look){return "data:image/svg+xml,"+encodeURIComponent(leadSvg(look))}
var SHAPES={AA:[5,4.6],E:[6,2.8],O:[3.6,4.4],U:[2.6,3],M:[5,.7],F:[4.5,1.5]};
/* painted mouth: the picture's own lower lip moves down. profile.mouth={line:[[x,y],...] (where the lips meet, left to
   right, percent), to: y below the lip where the picture stops moving}. Shapes: [how far it opens in percent, width 0-1] */
var OPEN={AA:[1.3,.95],E:[.8,1],O:[1.2,.7],U:[.75,.6],M:[0,1],F:[.4,.8]};
function paintedMouth(box,img,m){
  var cv=document.createElement("canvas");cv.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%";
  box.appendChild(cv);
  var gap=0,width=1,drawn=-1;
  return function(name){
    var s=OPEN[name]||[0,width];gap+=(s[0]-gap)*.55;width+=(s[1]-width)*.55;if(gap<.04)gap=0;
    var W=img.naturalWidth,H=img.naturalHeight,key=Math.round(gap*50)*100+Math.round(width*50);
    if(!W||key===drawn)return;drawn=key;
    if(cv.width!==W){cv.width=W;cv.height=H}
    var g=cv.getContext("2d");g.clearRect(0,0,W,H);if(!gap)return;
    var pts=m.line,x0=pts[0][0]*W/100,x1=pts[pts.length-1][0]*W/100,mid=(x0+x1)/2,half=(x1-x0)/2*width,low=m.to*H/100,i=0,x;
    for(x=Math.ceil(x0);x<x1;x++){
      while(i<pts.length-2&&x>pts[i+1][0]*W/100)i++;
      var a=pts[i],b=pts[i+1],y=(a[1]+(b[1]-a[1])*K((x*100/W-a[0])/(b[0]-a[0])))*H/100,u=(x-mid)/half,d=u*u<1?gap*H/100*Math.pow(1-u*u,.8):0;
      if(d<.3)continue;
      g.drawImage(img,x,y,1,low-y,x,y+d,1,low-y-d);
      g.fillStyle="#571a20";g.fillRect(x,y-.6,1,d+1.2);
      if(d>3.5&&u*u<.45){g.fillStyle="#e6d3cb";g.fillRect(x,y+.6,1,Math.min(d*.36,H*.0055)*(1-u*u))}
    }
  };
}
function K(v){return v<0?0:v>1?1:v}
/* painted avatar eyelids (profile.eyes=[leftX,rightX,y,rx,ry,skin], percent) */
function paintedFace(p){
  var h="",e=p.eyes;
  if(e){var rx=Number(e[3]),ry=Number(e[4]),y=Number(e[2]),skin=safe(e[5],"#e3a07f");
    h+=[Number(e[0]),Number(e[1])].map(function(x){return '<g data-lid="1" visibility="hidden"><ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+skin+'"/>'+
      '<path d="M'+(x-rx)+' '+(y+.2)+'Q'+x+' '+(y+ry*1.25)+' '+(x+rx)+' '+(y+.2)+'" fill="none" stroke="#2a1610" stroke-width=".45" stroke-linecap="round"/></g>'}).join("")}
  return h;
}
function LeadRig(box,profile){
  var open,rest=null,lids=[],glows=[],al=null,ar=null,talk=null;
  if(profile.image){
    box.className+=" painted";
    var img=document.createElement("img");img.alt="";img.src=profile.image;img.style.cssText="object-fit:contain;object-position:50% 100%";box.appendChild(img);
    var o=document.createElement("div");o.style.cssText="position:absolute;inset:0";
    o.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet">'+paintedFace(profile)+'</svg>';
    if(profile.mouth&&profile.mouth.line)talk=paintedMouth(box,img,profile.mouth);
    box.appendChild(o);
    rest=null;lids=o.querySelectorAll("[data-lid]");
  }else{
    box.innerHTML=leadSvg(profile.look).replace(' width="600" height="600"','');
    rest=box.querySelector("[data-rest]");lids=box.querySelectorAll("[data-lid]");glows=box.querySelectorAll("[data-glow]");
    al=box.querySelector('[data-arm="l"]');ar=box.querySelector('[data-arm="r"]');
  }
  open=box.querySelector("[data-open]");
  this.setMouth=function(name){if(talk){talk(name);return}var z=SHAPES[name];if(open){open.style.display=z?"":"none";if(z){open.setAttribute("rx",z[0]);open.setAttribute("ry",z[1])}}if(rest)rest.style.display=z?"none":""};
  this.setBlink=function(v){Array.prototype.forEach.call(lids,function(l){l.setAttribute("visibility",v>.45?"visible":"hidden")})};
  this.setArms=function(l,r){if(al)al.setAttribute("transform","rotate("+(-l*1.3).toFixed(2)+" 28 74)");if(ar)ar.setAttribute("transform","rotate("+(r*1.3).toFixed(2)+" 28 74)")};
  this.setGlow=function(v){Array.prototype.forEach.call(glows,function(g){g.setAttribute("opacity",String(v*.4))})};
}
window.leadInner=leadInner;window.leadSrc=leadSrc;window.LeadRig=LeadRig;
})();
