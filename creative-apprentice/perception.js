/* One captured screen. The screen outline and area 3.1's focus points
   come from the same saved perception run. Other areas use hand-marked
   examples on that frame, explicitly identified in the viewer. */
const screenGroups=[
  ['Menu bar and toolbar','Menu & toolbar',[
    ['Menu bar and level tab','Menu & level tab',[0,0,2168,63],[['File',77,12],['Window',178,12],['Tools',242,12],['Help',541,12]]],
    ['Main toolbar','Main toolbar',[0,47,2168,50],[['Save',26,76],['Selection Mode',181,75],['Play',495,75]]]
  ]],
  ['Level viewport','Level viewport',[
    ['Viewport toolbar','Viewport toolbar',[0,87,1741,55],[['Move',90,118],['Rotate',114,118],['Perspective',1297,118],['Lit',1453,118]]],
    ['Viewport','Viewport',[0,126,1741,634],[['Selected barrel',820,621]]]
  ]],
  ['Details panel','Details panel',[
    // Recorded positions are in the 1329 × 420 focus image. Keep the
    // original element IDs and show a selection of the clickable controls.
    ['Details header','Details header',[1725,86,443,140],[
      ['+ Add',922,174,5],['Blueprint',1079,174,6],['Help',1171,174,7],
      ['Lock selection',1261,174,8],['Edit in C++',1192,339,11]
    ]],
    ['Details search and categories','Search & categories',[1725,333,443,107],[['Search',1850,359],['General',1777,389],['Physics',2032,389],['All',1940,414]]],
    ['Transform and mobility','Transform & mobility',[1725,424,443,150],[['Location X',1940,472],['Rotation Y',2002,499],['Scale Z',2068,525],['Static',1940,552]]],
    ['Static Mesh and Materials','Mesh & materials',[1725,558,443,234],[['Static mesh',2081,607],['Materials',1745,689],['Material',2081,718]]],
    ['Physics and collision properties','Physics & collision',[1725,775,443,515],[['Simulate Physics',1921,827],['Enable Gravity',1921,935],['Constraints',1744,960],['Collision',1745,1230]]]
  ]],
  ['Content Browser','Content Browser',[
    ['Tabs','Tabs',[0,744,1741,50],[['Content Browser',84,772]]],
    ['Sources','Sources',[0,778,245,510],[['Red_Chair',99,916],['Materials',116,947],['Textures',107,979],['Collections',63,1253]]],
    ['Toolbar','Toolbar',[229,778,1512,81],[['+ Add',284,805],['Import',368,805],['Save All',458,805],['Search',516,834]]],
    ['Assets','Assets',[229,843,1512,445],[['red_chair',293,900]]]
  ]],
  ['Status bar','Status bar',[
    ['Drawers and console','Drawers & console',[0,1274,1475,44],[['Content Drawer',65,1297],['Output Log',187,1297],['Console',443,1297]]],
    ['Status indicators','Status indicators',[1459,1274,709,44],[['Diagnostics',1530,1296],['Trace',1642,1296],['Revision Control',2082,1296]]]
  ]],
  ['Windows taskbar','Windows taskbar',[
    ['Start, search and pinned apps','Start & pinned apps',[796,1304,586,56],[['Start',827,1336],['Search',944,1336],['Unreal Editor',1263,1336],['Blender',1308,1336]]],
    ['System tray','System tray',[1980,1304,188,56],[['Hidden icons',2002,1336],['Volume',2061,1336],['Clock',2124,1335]]]
  ]],
  ['Level Tools tooltip','Level Tools tooltip',[
    ['Level Tools panel','Level Tools panel',[228,18,96,50],[]]
  ]]
];
const screenAreas=screenGroups.flatMap(([group,,areas],g)=>areas.map(([name,short,src,points],j)=>{
  const ref=(g+1)+'.'+(j+1), recorded=ref==='3.1';
  const [x,y,w,h]=src;
  // Match the view transform used for an area. Display scaling does not
  // change which pixel the agent would address in the enlarged crop.
  const z=Math.min(3,Math.max(1,480/Math.min(w,h)),2048/Math.max(w,h));
  const width=Math.round(w*z),height=Math.round(h*z);
  const targets=points.map(([label,px,py,id])=>({
    label,id,x:recorded?px:Math.round((px-x)*z),y:recorded?py:Math.round((py-y)*z)
  }));
  return {g,j,group,ref,name,short,src,width,height,zoom:z,targets,recorded};
}));
const savedArea=screenAreas.find(a=>a.recorded);
// Inverse of the focus view transform. Round only after undoing the zoom.
function screenPoint(a,p) {
  return [Math.round(a.src[0]+p.x/a.zoom),Math.round(a.src[1]+p.y/a.zoom)];
}
const goalLead=2, returnAt=24.8, pressAt=27.35;

function perceptionScene(ctx, image, compact) {
  const W = compact ? 520 : 1080, H = compact ? 626 : 456;
  const paper='#faf9f5', ink='#202832', muted='#596776', rule='#cbd3d5';
  const blue='#185bb0', gold='#99601b', mint='#157663', violet='#6852a2', neutral='#4d5c6b';
  // The editor itself uses a dark theme. Use the light counterpart of each
  // accent for targets drawn directly over that screenshot.
  const highlight=c=>c===blue?'#8bd9ff':c===gold?'#ffd18e':c===mint?'#80efd0':c===violet?'#d5baff':'#daf1ff';
  const font = 'system-ui, -apple-system, sans-serif';
  const mono = '"SFMono-Regular", Menlo, Consolas, monospace';
  const panels = [
    {
      name:'Details', color:blue, region:[1734,94,430,1188],
      crop:[1734,101,430,114],
      words:[[1758,104,46,19],[1767,133,100,22],[2028,134,28,20],[1765,164,147,21]],
      icons:[[1741,132,23,23],[2008,134,19,20],[2072,132,24,23],[2103,132,23,23],[2134,132,22,23]],
      reading:['SM_Barrel322','Add'], wordSamples:[1,2], samples:[0,1]
    },
    {
      name:'Content Browser', color:gold, region:[1,752,1733,528],
      crop:[226,759,430,114],
      words:[[281,796,32,18],[351,796,43,18],[442,796,50,18],[539,796,29,18],[319,822,105,20]],
      icons:[[261,795,19,20],[331,795,20,20],[422,795,19,20],[294,822,22,22]],
      reading:['Add','Import'], wordSamples:[0,1], samples:[0,1]
    }
  ];
  const limit=x=>Math.max(0,Math.min(1,x));
  const between=(t,a,b)=>limit((t-a)/(b-a));
  const ease=x=>x*x*(3-2*x);
  const ramp=(t,a,b)=>ease(between(t,a,b));
  const mix=(a,b,p)=>a+(b-a)*p;
  const tween=(a,b,p)=>a.map((x,i)=>mix(x,b[i],p));
  const place=([x,y,w,h],origin,crop=[0,0,2168,1312])=>{
    const k=origin[2]/crop[2];
    return [origin[0]+(x-crop[0])*k,origin[1]+(y-crop[1])*k,w*k,h*k];
  };
  const pad=([x,y,w,h],d)=>[x-d,y-d,w+2*d,h+2*d];
  function fade(alpha,fn) {
    if(alpha<=0) return;
    ctx.save();ctx.globalAlpha*=limit(alpha);fn();ctx.restore();
  }
  function box([x,y,w,h],r,fill,outline,width=1) {
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);
    if(fill) {ctx.fillStyle=fill;ctx.fill()}
    if(outline) {ctx.strokeStyle=outline;ctx.lineWidth=width;ctx.stroke()}
  }
  function dot(x,y,r,c) {
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill();
  }
  function type(s,x,y,size=16,color=ink,weight=500,face=font,align='left') {
    ctx.font=weight+' '+size+'px '+face;ctx.textBaseline='middle';
    ctx.fillStyle=color;ctx.textAlign=align;ctx.fillText(s,x,y);
  }
  function photo(src,dest,r=3) {
    ctx.save();box(dest,r);ctx.clip();ctx.drawImage(image,...src,...dest);ctx.restore();
  }
  function stroke(points,color,width=1,progress=1) {
    if(progress<=0)return;
    ctx.save();ctx.beginPath();ctx.moveTo(...points[0]);
    let length=0;
    for(let i=1;i<points.length;i++){
      length+=Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]);
      ctx.lineTo(...points[i]);
    }
    if(progress<1)ctx.setLineDash([length*progress,length+1]);
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();ctx.restore();
  }
  function corners([x,y,w,h],c,d=9) {
    for(const a of [0,1])for(const b of [0,1]){
      const xx=x+w*a, yy=y+h*b;
      stroke([[xx+d*(1-2*a),yy],[xx,yy],[xx,yy+d*(1-2*b)]],c,2);
    }
  }
  function panelName(i,x,y) {
    const p=panels[i];
    type(p.name,x,y,18,p.color,600);
  }
  const surface=[0,0,2168,1312];
  const full=(x,y,w)=>[x,y,w,w*1312/2168];
  const input=compact?full(94,12,332):full(23,107,400);
  const map=compact?full(64,379,392):full(677,113,380);
  const deskFrame=compact?[16,18,488,488*1360/2168]:[21,31,628,628*1360/2168];
  const pointerOrigin=[895,673];
  const center=(s,x,y,fs,c=ink,w=600,face=font)=>type(s,x,y,fs,c,w,face,'center');

  // Draw a progressively revealed stream along a curve. The bright point follows
  // the curve itself, so it reaches the destination just as that layer lights up.
  function stream(a,b,c,elapsed,vertical=false,arrow=true) {
    if(elapsed<0)return;
    const [x,y]=a, dx=b[0]-x,dy=b[1]-y;
    const travel=u=>[x+dx*(vertical?ease(u):u),y+dy*(vertical?u:ease(u))];
    const k=limit(elapsed/.53);
    const line=Array.from({length:27},(_,j)=>travel(j*k/26));
    stroke(line,c+'68',1.45);
    const v=elapsed<.53?k:1;
    fade(Math.min(1,(1-v)*7,v*9),()=>{
      for(let j=0;j<9;j++)fade(1-j/9,()=>dot(...travel(Math.max(0,v-.014*j)),2.35-j*.16,c));
      dot(...travel(v),4.6,c+'32');dot(...travel(v),1.7,ink);
    });
    if(k===1&&arrow){
      const [u,f]=b,tip=vertical?[[u-4,f-6],b,[u+4,f-6]]:[[u-6,f-4],b,[u-6,f+4]];
      stroke(tip,c,1.55);
    }
  }

  // Schematic planes for localization, OCR, template matching and grouping.
  // The visual order of the reveals is separate from the runtime schedule.
  function face(kind,layer,c,sweep) {
    if(kind==='fusion'){
      const points=[[-38,-30],[-38,0],[-38,30],[0,-21],[0,21],[38,-40],[38,0],[38,40]];
      const edges=[[0,3],[1,3],[1,4],[2,4],[3,5],[3,6],[4,6],[4,7]];
      edges.forEach(([a,b])=>stroke([points[a],points[b]],c+'a0',2));
      points.forEach(([x,y],i)=>{
        const tint=i<3?[blue,mint,violet][i]:i<5?ink:c;
        dot(x,y,6.4,tint+'48');dot(x,y,4.4,tint);
      });
      return;
    }
    if(kind==='layout'&&layer===3) {
      for(const [x,y,w,h,tint] of [[-46,-43,92,12,neutral],[-46,-26,55,38,neutral],[-46,17,55,26,gold],[14,-26,32,69,blue]]){
        box([x,y,w,h],2,tint+'3d',tint,2.2);
      }
      return;
    }
    if(layer===3&&kind==='ocr') {
      center('Aa',0,0,55,c,600);
      stroke([[-43,30],[43,30]],c,2.4);
      return;
    }
    if(layer===3&&kind==='icon') {
      // A matched open padlock, echoing the glyph from the Details panel.
      box([-27,-3,51,38],5,c);
      ctx.beginPath();ctx.arc(14,-15,16,Math.PI,2*Math.PI);
      ctx.lineWidth=7;ctx.strokeStyle=c;ctx.stroke();
      stroke([[-2,-15],[-2,1]],c,7);dot(-2,12,5,paper);
      stroke([[-2,12],[-2,24]],paper,5);
      return;
    }
    const n=layer===0?9:layer===1?6:4, step=98/n;
    for(let j=0;j<n;j++)for(let i=0;i<n;i++) {
      const x=-49+i*step,y=-49+j*step;
      const activated=Math.sin(i*21.75+j*43.6+layer*17.2)>.3;
      const v=Math.max(0,1-Math.abs(i/n-sweep)*5);
      fade((activated ? 0.41:.095)+v*.46,()=>box([x+1.3,y+1.3,step-2.6,step-2.6],1.1,c));
    }
  }
  function model(x,y,size,kind,time,title) {
    const open=ramp(time,0,.7);
    if(!open)return;
    const tint=kind==='ocr'?mint:kind==='icon'?violet:blue;
    const labelOnSide=compact&&(kind==='layout'||kind==='fusion');
    fade(open,()=>{
      ctx.translate(x,y);
      ctx.save();ctx.scale(size,size);
      const phase=Math.min(1,time/1.75);
      for(let i=0;i<4;i++){
        const d=(i-1.5)*34*open, pulse=Math.max(0,1-Math.abs(phase*5-i-.8));
        const col=kind==='fusion'?[blue,mint,violet,blue][i]:tint;
        ctx.save();
        ctx.transform(.645,-.265,0,1,d,0);
        const wash=ctx.createLinearGradient(-58,-58,52,58);
        wash.addColorStop(0,col+'1d');wash.addColorStop(1,col+'05');
        box([-58,-58,116,116],8,i===3?'#ffffff':'#ffffffd9',col+(i===3?'df':'85'),1.6);
        box([-58,-58,116,116],8,wash);
        fade(pulse,()=>box([-58,-58,116,116],8,col+'20',col,2.3));
        if(kind==='fusion'&&i<3)face('features',i,col,phase);
        else face(kind,i,col,phase);
        ctx.restore();
      }
      ctx.restore();
      if(labelOnSide)type(title,kind==='fusion'?68:89,0,19,ink,600);
      else if(kind==='fusion')center(title,11,size*78+23,17);
      else center(title,0,size*78+(compact?18:23),compact?20:18);
    });
  }
  function cursor(x,y,scale=1) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    ctx.beginPath();ctx.moveTo(0,0);
    for(const p of [[2,23],[8,17],[13,27],[18,24.5],[13,15],[21,14]])ctx.lineTo(...p);
    ctx.closePath();ctx.fillStyle='#fff';ctx.strokeStyle='#061019';ctx.lineWidth=2;
    ctx.fill();ctx.stroke();ctx.restore();
  }
  function goal(t,frame) {
    const size=compact?32:30,words=['Add a ','component',' to'];
    const x=compact?W/2:707,y=compact?425:207;
    ctx.font='600 '+size+'px '+font;
    let left=compact?x-ctx.measureText(words.join('')).width/2:x;
    for(const word of words){
      type(word,left,y,size,word==='component'?blue:ink,600);
      left+=ctx.measureText(word).width;
    }
    type('the selected barrel.',x,y+size*1.28,size,ink,600,font,compact?'center':'left');
    const start=tween([965,728],pointerOrigin,ramp(t,-1.94,-.82));
    cursor(...place([...start,0,0],frame,desktop).slice(0,2),.85);
  }
  function opening(t) {
    const slide=ramp(t,1.4,2.42);
    const frame=tween(deskFrame,input,slide);
    photo(tween(desktop,surface,slide),frame,4);
    fade(1-ramp(t,1.4,1.95),()=>goal(t,frame));
    if(compact){
      stream([260,221],[260,240],blue,t-2.18,true);
      stream([260,350],[260,371],blue,t-3.6,true);
    }else{
      stream([431,228],[462,228],blue,t-2.12);
      stream([638,228],[668,228],blue,t-3.53);
    }
    model(compact?260:550,compact?295:228,compact ? 0.63:.9,'layout',t-2.32,'Layout model');
    const appear=ramp(t,3.87,4.47);
    fade(appear,()=>{
      fade(.5*(1-ramp(t,4.48,5.5)),()=>photo(surface,map,4));
      const regions=[
        [[0,0,2167,89],'Toolbar',neutral],
        [[2,95,1732,657],'Viewport',neutral],
        ...panels.map(p=>[p.region,p.name,p.color])
      ];
      regions.forEach(([region,name,c],i)=>{
        const a=ramp(t,4.17+i*.23,4.81+i*.23);
        fade(a,()=>{
          const [x,y,w,h]=place(region,map);
          box([x,y,w,h],1,i===0?'#eef1f4':paper+'e5');
          box([x,y,w,h],1,c+(i<2?'08':'13'));
          stroke([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],c+'a0',1.4,a);
          fade(ramp(a,.4,1),()=>{
            const fs=i===0?13:i===2?16:18;
            center(name,x+w/2,y+h/2,fs,c);
          });
        });
      });
    });
  }
  function panelCrop(i,moving) {
    const width=compact?427-moving*36:411;
    return [compact?(520-width)/2:30,compact?37+156*i+moving*(i*22-5):60+214*i,width,width*114/430];
  }
  function detect(p,b,t,i) {
    const [x,y,w,h]=b;
    for(const [kind,rects] of [p.words,p.icons].entries()) {
      const c=highlight(kind?violet:mint);
      rects.forEach((rect,n)=>{
        const loc=place(rect,b,p.crop);
        const start=8.02+1.87*(loc[0]-x)/w+.16*i;
        const keep=(kind?p.samples:p.wordSamples).includes(n);
        const release=keep?12.15:Math.max(start+.37,9.36);
        fade(ramp(t,start,start+.22)*(1-ramp(t,release,release+.52)),()=>box(pad(loc,1),kind?5:1,c+'1e',c,1.5));
      });
    }
    const k=between(t,8.02+i*.16,9.89+i*.16);
    if(k>0&&k<1){
      const xx=x+w*k;
      const g=ctx.createLinearGradient(xx-68,0,xx,0);
      g.addColorStop(0,highlight(mint)+'00');g.addColorStop(1,highlight(mint)+'42');
      ctx.save();box(b,3);ctx.clip();ctx.fillStyle=g;ctx.fillRect(xx-68,y,68,h);
      stroke([[xx,y],[xx,y+h]],'#bcf9ed',1.6);ctx.restore();
    }
  }
  function readers(t) {
    // Show the two parallel readings, with the panel colors retained at the output.
    for(let j=0;j<2;j++){
      const c=j?violet:mint,dt=t-7.56-j*.24;
      const x=compact?139+244*j:595, y=compact?399:111+j*213;
      if(compact) {
        stream([x,316],[x,343],c,dt,true);
      }else{
        const a=114+j*214;
        stream([449,a],[484,228],panels[j].color,dt,false,false);
        stream([484,228],[522,y],c,dt-.42);
        stream([669,y],[731,y],c,dt-1.49);
      }
      if(!compact)fade(ramp(t,7.85,8.18),()=>dot(484,228,3.7,neutral));
      model(x,y,compact ? 0.62:.76,j?'icon':'ocr',dt-.46,j?'Icon matching':'OCR');
    }
  }
  function readings(t,i,b,fold) {
    const p=panels[i], [x,y,w,h]=b;
    for(let j=0;j<2;j++){
      const show=ramp(t,9.64+.22*i+.5*j,10.27+.22*i+.5*j);
      const settle=compact?ramp(fold,.23,.72):fold;
      fade(show*(compact?1-ramp(fold,0,.23)+ramp(fold,.72,1):1),()=>{
        const start=compact?[j?312:42,519+i*64]:[754,86+51*i+213*j];
        const dest=[x+(j?w-(compact?72:74):0),y+h+(compact?21:32)];
        // First align each reading with the corresponding panel, then
        // slide it under the crop. Text leads the icons into the row.
        const xProgress=compact?settle:ramp(fold,j ? 0.33:.04,1);
        const yProgress=compact?settle:ramp(fold,j ? 0.15:0,j ? 0.69:.47);
        const xx=mix(start[0],dest[0],xProgress);
        const yy=mix(start[1],dest[1],yProgress);
        const size=mix(compact?19:18,compact?18:16,fold);
        if(!j || fold<1)fade(j?1-fold:1,()=>dot(xx,yy,4,p.color));
        if(j===0){
          let left=xx+14;
          for(const word of p.reading){
            type(word,left,yy,size,mint,500,mono);
            left+=ctx.measureText(word).width+17;
          }
        }else{
          const d=mix(compact?33:37,compact?25:26,fold);
          p.samples.forEach((which,k)=>{
            const r=[xx+14*(1-fold)+k*(d+mix(13,10,fold)),yy-d/2,d,d];
            photo(p.icons[which],r,3);box(pad(r,2),4,null,violet+'75',1.1);
          });
        }
      });
    }
  }
  const desktop=[0,0,2168,1360];
  const overview=compact?[16,17,245,245*1360/2168]:[24,105,366,366*1360/2168];
  const tone=g=>g===2?blue:g===3?gold:neutral;
  const groupPlace=(g,expanded)=>{
    const col=g>=3?1:0;
    if(!expanded){
      return compact?[19+249*col,497+35*(g-3*col)]:[750,61+55*g];
    }
    const n=[0,3,6,0,5,8,11][g];
    return compact?[15+250*col,205+31.8*n]:[422+324*col,33+31.8*n];
  };
  function rowPlace(a) {
    const [x,y]=groupPlace(a.g,true);
    return [x+5,y+(a.j+1)*31.8];
  }
  function regionBox(a){
    const [x,y]=rowPlace(a);
    return [x-6,y-15,compact?238:303,30];
  }
  // In the walkthrough, the L2 output opens one branch. The interactive
  // inspector below still renders the entire outline from the same data.
  const guideDesk=compact?[22,22,476,476*1360/2168]:deskFrame;
  const branch=screenAreas.filter(item=>item.g===savedArea.g);
  const branchHeading=compact?[50,356]:[702,83];
  const rowSpacing=compact?45:52;
  const guideRow=i=>[branchHeading[0]+24,branchHeading[1]+rowSpacing*(i+1)-20,compact?377:325,40];
  function guidedOutline(t) {
    const open=ramp(t,16.92,18.03), mark=ramp(t,19.04,19.65);
    const header=branchHeading;
    const spacing=rowSpacing;
    const area=savedArea;
    const region=place(area.src,guideDesk,desktop);
    fade(ramp(t,17.34,18.04),()=>{
      photo(desktop,guideDesk,4);
      const bounds=tween(place(panels[0].region,guideDesk,desktop),region,mark);
      ctx.save();box(guideDesk,4);ctx.clip();
      ctx.beginPath();ctx.rect(...guideDesk);ctx.rect(...bounds);
      ctx.fillStyle=paper+'73';ctx.fill('evenodd');ctx.restore();
      box(pad(bounds,1),2,null,blue,2);
    });
    screenGroups.forEach(([long,short],g)=>{
      const [x,y]=groupPlace(g,false), chosen=g===area.g;
      const appear=ramp(t,14.72+.166*g,15.12+.166*g);
      const stay=chosen?1:1-ramp(t,16.88,17.32);
      fade(stay*appear,()=>{
        const k=chosen?ramp(t,17.08,18.03):0;
        const tx=mix(x,header[0],k)+(1-appear)*14,ty=mix(y,header[1],k);
        const col=chosen||g===3?tone(g):muted;
        const size=mix(compact?19:18,24,k);
        type(String(g+1),tx,ty,size,col,500,mono);
        type(compact?short:long,tx+27,ty,size,chosen||g===3?col:neutral,chosen||g===3?600:400);
      });
    });
    if(!open)return;
    const [x,y]=header,childX=x+24;
    stroke([[x+7,y+25],[x+7,y+spacing*branch.length]],rule,1.4,ramp(t,17.86,18.74));
    branch.forEach((item,i)=>{
      const show=ramp(t,17.86+.105*i,18.24+.105*i), yy=y+spacing*(i+1);
      const active=item===area;
      fade(show*(active?1:1-mark*.13),()=>{
        ctx.translate((1-show)*10,0);
        stroke([[x+7,yy],[childX-3,yy]],active&&mark>.6?blue:rule,1.4);
        if(active)fade(mark,()=>{
          const r=guideRow(i);
          box(r,5,blue+'16',blue+'88');
          const right=r[0]+r[2]-19;
          stroke([[right-3,yy-5],[right+2,yy],[right-3,yy+5]],blue,1.8);
        });
        type(item.ref,childX+12,yy,18,active?blue:muted,500,mono);
        type(item.short,childX+64,yy,compact?21:19,active?ink:neutral,active?600:400);
      });
    });
  }
  function fullOutline(t,a) {
    const expand=ramp(t,compact?17.08:17.32,17.97);
    const mark=ramp(t,19.41,19.97);
    const c=tone(a.g);
    fade(ramp(t,17.28,17.91),()=>{
      photo(desktop,overview,4);
      const [x,y,w,h]=overview;
      const headX=compact?280:x,headY=compact?76:y-39;
      type('Screen outline',headX,headY,compact?21:22,ink,600);
      fade(mark,()=>{
        box(overview,4,paper+'73');
        const loc=place(a.src,overview,desktop);
        photo(a.src,loc,1);
        corners(pad(loc,3),c,6);
        box(pad(loc,1.5),1,c+'22',c,1.6);
        const yy=compact?113:y+h+38;
        type(a.ref,headX,yy,19,c,600,mono);
        const name=compact?a.short:a.name;
        ctx.font='600 18px '+font;
        const fit=Math.min(1,(compact?184:320)/ctx.measureText(name).width);
        type(name,headX+46,yy,18*fit,ink,600);
      });
    });
    // Retain the region headers as they open into their numbered areas.
    screenGroups.forEach(([long,short],g)=>{
      const k=ramp(t,14.72+.166*g,15.12+.166*g);
      const from=groupPlace(g,false),to=groupPlace(g,true);
      const x=mix(from[0],to[0],ramp(t,16.96,17.55));
      const y=mix(from[1],to[1],expand);
      const c=tone(g);
      fade(k,()=>{
        ctx.translate((1-k)*14,0);
        type(String(g+1),x,y,compact?19:18,c,600,mono);
        type(compact?short:long,x+25,y,compact?19:mix(20,18,expand),g===2||g===3?c:ink,600);
      });
    });
    for(const item of screenAreas) {
      const [x,y]=rowPlace(item);
      const k=ramp(t,17.7+(y-(compact?205:33))*.0022,18.19+(y-(compact?205:33))*.0022);
      const chosen=item===a?mark:0;
      fade(k,()=>{
        ctx.translate(0,-6*(1-k));
        const col=tone(item.g);
        fade(chosen,()=>{
          box(regionBox(item),4,col+'1d',col+'90');
          const r=regionBox(item), xx=r[0]+r[2]-13;
          stroke([[xx-4,y-5],[xx+1,y],[xx-4,y+5]],col,1.7);
        });
        type(item.ref,x+5,y,compact?16:15,chosen?col:muted,500,mono);
        const label=compact?item.short:item.name;
        const fs=compact?16.5:15.5, weight=chosen?600:400;
        ctx.font=weight+' '+fs+'px '+font;
        const fit=Math.min(1,((compact?238:303)-51-(chosen?22:3))/ctx.measureText(label).width);
        type(label,x+45,y,fs*fit,chosen?ink:neutral,weight);
      });
    }
  }
  function fitRect(src,[x,y,w,h],maxScale=Infinity) {
    const k=Math.min(w/src[2],h/src[3],maxScale);
    const rw=src[2]*k,rh=src[3]*k;
    return [x+(w-rw)/2,y+(h-rh)/2,rw,rh];
  }
  function focusFrame(a) {
    const area=compact?[20,70,480,198]:[29,71,656,314];
    const thin=a.src[2]/a.src[3]>6;
    if(thin)area[3]=compact?59:81;
    return fitRect(a.src,area,3);
  }
  const guideFrame=fitRect(savedArea.src,compact?[20,193,480,152]:[144,70,792,252]);
  const guidePoint=aim(savedArea,savedArea.targets[0],guideFrame);
  const cropNote=[guidePoint[0]-(compact?19:32),guideFrame[1]+guideFrame[3]+(compact?77:63)];
  function coordinate(title,x,y,[cx,cy],accent) {
    const size=compact?21:19;
    type(title,x-14,y,size,muted,500,font,'right');
    type('('+cx+', '+cy+')',x+3,y,size,accent,600,mono);
  }
  function guideFocus(t) {
    const a=savedArea;
    const zoom=ramp(t,21.35,22.56);
    const b=tween(place(a.src,guideDesk,desktop),guideFrame,zoom);
    const [x,y,w,h]=b;
    const [px,py]=guidePoint;
    if(t<returnAt) {
      photo(a.src,b,4);
    }
    const show=ramp(t,22.57,23.19);
    fade(show,()=>{
      const button=place([1997,132,69,24],b,a.src);
      box(pad(button,2),4,highlight(blue)+'15',highlight(blue),2);
      stroke([[px,y+h+1],[px,cropNote[1]-22]],blue+'bd',1.3,ramp(t,22.91,23.54));
      fade(ramp(t,22.86,23.24),()=>dot(px,py,3.5,highlight(blue)));
      if(t<returnAt)fade(ramp(t,23.19,23.64),()=>coordinate('Crop',...cropNote,[a.targets[0].x,a.targets[0].y],blue));
    });
  }
  const listX=compact?26:735, listW=compact?468:320;
  function rowTarget(a,i) {
    const top=compact?340:222-(a.targets.length-1)*26;
    return [listX-5,top+(compact?51:52)*i-22,listW+10,44];
  }
  function aim(a,point,frame) {
    return [frame[0]+point.x*frame[2]/a.width,frame[1]+point.y*frame[3]/a.height];
  }
  function reticle(x,y,c,pulse) {
    dot(x,y,5,'#061019bf');
    dot(x,y,3,c);
    for(const [i,j] of [[1,0],[0,1],[-1,0],[0,-1]]){
      const ray=[[x+i*7,y+j*7],[x+i*16,y+j*16]];
      stroke(ray,'#0a0e15',3);stroke(ray,c,1.4);
    }
    fade(1-pulse,()=>box([x-12-24*pulse,y-12-24*pulse,24+48*pulse,24+48*pulse],42,null,c,2));
  }
  function focus(t,a,which) {
    const c=tone(a.g),pt=a.targets[which];
    const zoom=ramp(t,21.35,22.56);
    const after=ramp(t,22.12,22.74);
    const lights=ramp(t,23.0,23.59);
    const b=tween(place(a.src,overview,desktop),focusFrame(a),zoom);
    const [x,y,w,h]=b;
    if(t<returnAt||!pt){
      photo(a.src,b,4);
      box(b,4,null,c+'c4',1.6);
    }
    fade(after,()=>{
      const left=compact?21:29, top=compact?33:43;
      type(a.ref,left,top,compact?20:21,c,600,mono);
      type(compact?a.short:a.name,left+51,top,compact?20:22,ink,600);
      type(a.width+' × '+a.height+' px',compact?499:684,top,compact?16:15,muted,500,mono,'right');
      if(!pt) {
        const px=compact?260:listX,py=compact?335:195;
        type('Level Tools',px,py,23,ink,600,font,compact?'center':'left');
        type('Read-only tooltip',px,py+37,18,muted,500,font,compact?'center':'left');
        return;
      }
      const ly=compact?293:rowTarget(a,0)[1]-28;
      type(a.recorded?'Click targets':'Annotated targets',listX,ly,compact?20:18,ink,600);
      type('Crop pixels',listX+listW,ly,compact?17:15,muted,500,mono,'right');
      a.targets.forEach((p,i)=>{
        const row=rowTarget(a,i), yy=row[1]+22;
        fade(ramp(t,22.23+.13*i,22.75+.13*i),()=>{
          const selected=i===which;
          if(selected)fade(lights,()=>box(row,5,c+'18',c+'96',1.25));
          const color=selected?c:muted;
          if(p.id)type(p.id.toString().padStart(2,'0'),listX+4,yy,compact?17:14,color,500,mono);
          type(p.label,listX+(p.id?(compact?45:35):5),yy,compact?20:17,selected?ink:neutral,selected?600:500);
          type('('+p.x+', '+p.y+')',listX+listW-5,yy,compact?19:16,color,selected?600:500,mono,'right');
        });
      });
    });
    if(!pt)return;
    const [px,py]=aim(a,pt,b);
    const thin=a.src[2]/a.src[3]>6;
    fade(lights,()=>{
      a.targets.forEach((p,i)=>{
        const [tx,ty]=aim(a,p,b);
        if(a.recorded){
          const dir=p.id===11?1:-1;
          const tabY=dir>0?y+h+21:y-21;
          const active=i===which;
          const from=tabY-10*dir;
          const to=ty+dir*(active?17:7);
          const edge=dir>0?y+h:y;
          stroke([[tx,from],[tx,edge]],active?c:rule,active?1.5:1);
          stroke([[tx,edge],[tx,to]],active?highlight(c):'#adbfcc9e',active?1.5:1);
          box([tx-13,tabY-10,26,20],4,active?c:paper,active?c:rule);
          center(String(p.id).padStart(2,'0'),tx,tabY,compact?14:13,active?'#ffffff':neutral,600,mono);
        }
        if(i===which)return;
        dot(tx,ty,5.5,'#0c131bdd');dot(tx,ty,3.5,'#f1f8ff');
      });
      if(thin){
        // Keep the entire narrow toolbar visible above a readable detail.
        const sw=Math.min(248,a.src[2]),sh=a.src[3];
        const dx=Math.min(a.src[2]-sw,Math.max(0,pt.x*a.src[2]/a.width-sw/2));
        const crop=[a.src[0]+dx,a.src[1],sw,sh];
        const z=fitRect(crop,compact?[35,151,450,105]:[55,205,600,162],3);
        const [tx,ty]=aim(a,pt,b);
        dot(tx,ty,7,'#0b1721');dot(tx,ty,4,highlight(c));
        const w=z[2],h=z[3],zx=z[0],zy=z[1];
        const xx=zx+(pt.x*a.src[2]/a.width-dx)*w/sw,yy=zy+pt.y*h/a.height;
        const loc=place(crop,b,a.src);
        box(pad(loc,2),2,null,highlight(c),1.5);
        for(const k of [0,1])stroke([[loc[0]+k*loc[2],loc[1]+loc[3]+3],[zx+k*w,zy]],c+'67',1.2);
        photo(crop,z,3);box(z,3,null,c+'a2');reticle(xx,yy,highlight(c),1);
      }else{
        const k=ramp(t,23,23.78);
        fade(a.recorded ? .39:.7,()=>{
          ctx.setLineDash([4,5]);
          if(!a.recorded)stroke([[px,y-7],[px,mix(y,py,k)]],highlight(c),1.35);
          stroke([[x-7,py],[mix(x,px,k),py]],highlight(c),1.35);
        });
        if(!a.recorded)stroke([[px,y-7],[px,y+1]],c,2);
        stroke([[x-7,py],[x+1,py]],c,2);
        fade(ramp(t,23.51,23.89),()=>reticle(px,py,highlight(c),between(t,23.54,24.51)));
      }
    });
  }
  // Bring the chosen patch back alongside the same desktop. Both views
  // track one pointer in screen space. The click is an animation, using
  // the saved target rather than assuming anything about the next frame.
  function clickScene(t,a,pt,explore) {
    const c=tone(a.g), point=screenPoint(a,pt);
    const move=ramp(t,returnAt,26.04), show=ramp(t,25.86,26.18);
    const travel=ramp(t,26.15,pressAt-.13), down=ramp(t,pressAt-.13,pressAt);
    const lift=ramp(t,pressAt,pressAt+.19), ring=between(t,pressAt,pressAt+.72);
    const [sx,sy]=point;
    const position=tween(pointerOrigin,point,travel);
    position[1]-=Math.min(95,Math.abs(sy-pointerOrigin[1])*.28)*Math.sin(travel*Math.PI);
    // Tighten the lens around the point. Keep the original screen edges
    // when the control sits close to an edge of the window.
    const lens=compact?[20,398,480,158]:[690,157,363,134];
    const sw=206,sh=sw*lens[3]/lens[2];
    const patch=[Math.max(0,Math.min(sx-sw/2,desktop[2]-sw)),
      Math.max(0,Math.min(sy-sh/2,desktop[3]-sh)),sw,sh];
    const src=tween(a.src,patch,move);
    const b=tween(explore?focusFrame(a):guideFrame,lens,move);
    // A very tall panel or a thin toolbar can have a different aspect
    // ratio from the lens. Fit each intermediate crop without stretching.
    const viewport=fitRect(src,b);
    const on=(pos,frame,source)=>place([...pos,0,0],frame,source).slice(0,2);
    const card=place(patch,deskFrame,desktop);
    const accent=t>=pressAt?mint:c;
    function press(frame,source,size) {
      const [tx,ty]=on(point,frame,source);
      if(down>0){
        dot(tx,ty,6*size,highlight(accent));
        fade(down*(1-ring),()=>{
          const r=(8+ring*36)*size;
          box([tx-r,ty-r,r*2,r*2],r,highlight(accent)+'23',highlight(accent),2.5);
        });
      }
      const [x,y]=on(position,frame,source);
      cursor(x,y,(1-.25*(down-lift))*size);
    }
    fade(ramp(t,25.07,25.94),()=>{
      photo(desktop,deskFrame,4);
      fade(show,()=>{
        box(pad(card,2),3,highlight(accent)+'0c',highlight(accent),1.6);
        if(a.recorded&&!compact){
          const from=[card[0]+card[2]+3,card[1]+card[3]/2];
          const to=[lens[0]-2,lens[1]+lens[3]/2];
          const line=[from,[666,from[1]],[666,to[1]],to];
          stroke(line,accent+'98',1.4,show);
        }
      });
      press(deskFrame,desktop,.85);
    });
    photo(src,viewport,4);
    box(viewport,4,null,accent+'cf',1.6);
    fade(1-ramp(t,25.94,26.78),()=>dot(...on(point,viewport,src),3.5,highlight(c)));
    fade(show,()=>{
      ctx.save();box(lens,4);ctx.clip();press(lens,patch,1.22);ctx.restore();
      const action=(a.recorded?'Details':a.ref)+'  ›  '+pt.label;
      const fs=compact?22:25;
      ctx.font='600 '+fs+'px '+font;
      const fit=Math.min(1,(compact?450:360)/ctx.measureText(action).width);
      center(action,lens[0]+lens[2]/2,compact?361:118,fs*fit,ink);
    });
    const end=compact?[231,590]:[842,340];
    const note=tween(cropNote,end,move);
    if(!explore)fade(1-ramp(move,.38,.72),()=>coordinate('Crop',...note,[pt.x,pt.y],c));
    fade(ramp(move,.77,1),()=>coordinate('Screen',...note,point,accent));
  }
  function labeler(t) {
    const dt=t-13.56;
    for(let i=0;i<2;i++){
      if(compact){
        stream([175+i*170,350],[244+i*32,377],i?violet:mint,dt+.18,true);
      }else{
        const y=156+214*i,side=i?1:-1;
        stream([450,y],[509,228+side*29],panels[i].color,dt+.09);
      }
    }
    if(compact)stream([260,455],[260,477],blue,dt-.98,true);
    else stream([675,228],[728,228],blue,dt-.95);
    model(compact?260:590,compact?414:228,compact ? .48:.86,'fusion',dt,'L2 labeler');
  }
  function readPanels(t) {
    const fold=ramp(t,12.33,13.66);
    fade(1-ramp(t,12.3,12.87),()=>readers(t));
    for(let i=0;i<2;i++){
      const p=panels[i];
      const pull=ramp(t,6.4+.12*i,7.56+.12*i);
      const b=tween(place(p.crop,map),panelCrop(i,fold),pull);
      fade(ramp(pull,0,.27),()=>{
        photo(p.crop,b,3);
        box(b,3,null,p.color+'b9',1.35);
        fade(ramp(pull,.56,1),()=>panelName(i,b[0],b[1]-(compact?16:22)));
        detect(p,b,t,i);
        readings(t,i,b,fold);
      });
    }
    labeler(t);
  }
  function render(time,a=savedArea,which=0,explore=a!==savedArea||which!==0) {
    const t=time-goalLead;
    ctx.fillStyle=paper;ctx.fillRect(0,0,W,H);ctx.lineJoin='round';ctx.lineCap='round';
    fade(1-ramp(t,6.4,7.42),()=>opening(t));
    if(t>6.4)fade(1-ramp(t,16.76,17.16),()=>readPanels(t));
    if(t>14.7)fade(1-ramp(t,21.34,22.14),()=>explore?fullOutline(t,a):guidedOutline(t));
    if(t>=21.35){
      const pt=a.targets[which];
      fade(pt?1-ramp(t,returnAt,25.27):1,()=>explore?focus(t,a,which):guideFocus(t));
      if(pt&&t>=returnAt)clickScene(t,a,pt,explore);
    }
  }
  // Share exact drawing geometry with native pointer/keyboard targets.
  function hitboxes(mode,a){
    if(mode==='branch')return branch.map((_,i)=>guideRow(i));
    if(mode==='add')return [pad(place([1997,132,69,24],guideFrame,savedArea.src),6)];
    if(mode==='outline')return screenAreas.map(item=>regionBox(item));
    if(mode==='focus') {
      const rows=a.targets.map((_,i)=>rowTarget(a,i));
      if(!a.recorded)return rows;
      const b=focusFrame(a);
      const r=compact?16:21;
      const icons=a.targets.map(p=>{
        const [x,y]=aim(a,p,b);
        const other=p.id===11?b[1]+b[3]+34:b[1]-34;
        return [x-r,Math.min(y-r,other),2*r,Math.abs(other-y)+r];
      });
      return rows.concat(icons);
    }
    return [];
  }
  return {width:W,height:H,render,hitboxes};
}
perceptionScene.timeline={
  start:[0,...[1.4,6.4,12.4,16.9,21.35,returnAt].map(t=>t+goalLead)],
  still:[2,...[5.91,11.74,16.68,20.85,24.64,30].map(t=>t+goalLead)],
  duration:30+goalLead
};

function setupPerception(root) {
  const canvas=root.querySelector('canvas');
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const picture=root.querySelector('img');
  const controls=root.querySelector('.stage-bar');
  const slider=controls.querySelector('input');
  const play=root.querySelector('.motion-toggle');
  const inspect=root.querySelector('.inspect');
  const readout=root.querySelector('.motion-caption');
  const browse=root.querySelector('.motion-browse');
  const picker=browse.querySelector('select');
  const back=browse.querySelector('button');
  const hint=browse.querySelector('.motion-hint');
  const hitLayer=root.querySelector('.motion-hits');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const {start,still,duration}=perceptionScene.timeline;
  slider.max=duration;
  const captions=[
    'The agent starts with a task in Unreal Engine.',
    'We split the screen into panels.',
    'We find the text and icons in each panel.',
    'We organize the controls into a screen outline.',
    'The agent finds the barrel’s settings in the outline.',
    'The agent zooms in to see where to click.',
    'The agent clicks Add on the full screen.'
  ];
  const lastStep=start.length-1, focusStep=lastStep-1, outlineStep=focusStep-1;
  let time=reduce.matches ? still[0] : 0, area=savedArea, target=0, index=-1;
  let active=!reduce.matches, visible=false, frame=0, last=0, scene, lastSize='';
  let mode='', hitKey='', exploring=false;
  const detailsBranch=screenAreas.filter(item=>item.g===savedArea.g);
  function setExplore(value) {
    exploring=value;
    index=-1;
    inspect.setAttribute('aria-pressed',String(value));
    inspect.setAttribute('aria-label',value?'Done':'Explore');
    inspect.title=value?'Return to the guided example':'Browse all screen areas and click targets';
    if(!value){area=savedArea;target=0}
  }
  for(const item of screenAreas) {
    const opt=document.createElement('option');
    opt.value=item.ref;
    opt.textContent=item.ref+' '+item.name;
    picker.append(opt);
  }
  function describeTarget(){
    if(!exploring){
      readout.textContent=captions[index];
      return;
    }
    const point=area.targets[target];
    const click=point&&index===lastStep;
    const parts=[area.ref+' '+area.name];
    if(point){
      parts.push((area.recorded?'Detected':'Annotated')+' target › '+point.label);
      parts.push('Crop ('+point.x+', '+point.y+')');
      if(click)parts.push('Screen ('+screenPoint(area,point).join(', ')+')');
    }else parts.push('Read-only tooltip');
    readout.textContent=parts.join('  ·  ');
  }
  function selectArea(item){
    area=item;target=0;picker.value=area.ref;
    if(reduce.matches||mode!=='outline'||!visible)seek(focusStep);
    else {
      time=goalLead+20.93;active=true;sync();update();
    }
  }
  function showClick(){
    if(!area.targets.length){seek(focusStep);return}
    if(reduce.matches||!visible){seek(lastStep);return}
    time=start[lastStep]-.78;
    active=true;sync();update();
  }
  function highlight(i) {
    if(mode!=='outline')return;
    const item=screenAreas[i];
    if(item!==area){
      area=item;target=0;picker.value=item.ref;
      scene.render(time,area,target,exploring);
    }
  }
  function buildHits() {
    const key=[mode,scene.width,mode==='outline'?'':area.ref].join('/');
    if(key===hitKey)return;
    hitKey=key;
    hitLayer.replaceChildren();
    browse.hidden=!exploring||!mode;
    picker.value=area.ref;
    back.hidden=mode==='outline';
    back.textContent=mode==='click'?'← Focus':'← Outline';
    hint.textContent=mode==='outline'?'Choose an area':mode==='click'?'Try another area':area.targets.length?'Choose a target to click':'Read-only';
    if(!mode)return;
    const isOutline=mode==='outline', isBranch=mode==='branch';
    const items=isBranch?detailsBranch:isOutline?screenAreas:area.targets;
    scene.hitboxes(mode,area).forEach(([x,y,w,h],j)=>{
      const i=j%items.length;
      const style={left:x*100/scene.width+'%',top:y*100/scene.height+'%',
        width:w*100/scene.width+'%',height:h*100/scene.height+'%'};
      // The marker and its row trigger one accessible control.
      if(i!==j){
        const marker=document.createElement('span');
        marker.className='crop-point';
        marker.setAttribute('aria-hidden','true');
        Object.assign(marker.style,style);
        const row=hitLayer.children[i];
        marker.addEventListener('click',()=>row.click());
        hitLayer.append(marker);
        return;
      }
      const item=items[i];
      const button=document.createElement('button');
      button.type='button';
      button.setAttribute('aria-label',isOutline||isBranch?'Focus '+item.ref+' '+item.name:
        item.label+' at '+item.x+', '+item.y+' crop pixels');
      Object.assign(button.style,style);
      if(isBranch){
        button.addEventListener('focus',()=>{if(active)seek(outlineStep)});
        button.addEventListener('click',()=>{
          if(item!==savedArea)setExplore(true);
          selectArea(item);
          slider.focus({preventScroll:true});
        });
      }else if(isOutline){
        button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!active)highlight(i)});
        button.addEventListener('focus',()=>{if(active)seek(outlineStep);highlight(i)});
        button.addEventListener('click',()=>{selectArea(item);slider.focus({preventScroll:true})});
      }else{
        button.setAttribute('aria-pressed',String(i===target));
        button.addEventListener('focus',()=>{if(active)seek(focusStep)});
        button.addEventListener('click',()=>{
          target=i;
          hitLayer.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===target)));
          slider.focus({preventScroll:true});
          showClick();
        });
      }
      button.addEventListener('keydown',e=>{
        if(!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key))return;
        e.preventDefault();
        const dir=e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1;
        const nodes=hitLayer.children;
        const count=mode==='add'?1:items.length;
        nodes[(i+dir+count)%count].focus({preventScroll:true});
      });
      hitLayer.append(button);
    });
  }
  function fit() {
    const size=canvas.getBoundingClientRect();
    const portrait=size.height>size.width;
    const signature=[size.width,window.devicePixelRatio,portrait].join('/');
    if(lastSize===signature || size.width<1)return;
    lastSize=signature;
    scene=perceptionScene(ctx,picture,portrait);
    const k=Math.min(3,Math.max(1.5,window.devicePixelRatio||1))*size.width/scene.width;
    canvas.width=Math.round(scene.width*k);
    canvas.height=Math.round(scene.height*k);
    ctx.setTransform(canvas.width/scene.width,0,0,canvas.height/scene.height,0,0);
    ctx.imageSmoothingEnabled=true;
    ctx.imageSmoothingQuality='high';
    update();
  }
  function update() {
    if(!scene)return;
    const next=start.reduce((i,s,j)=>time>=s?j:i,0);
    if(index!==next) {
      index=next;
      if(index>=focusStep)describeTarget();
      else if(exploring&&index===outlineStep)readout.textContent='The outline groups controls by panel.';
      else readout.textContent=captions[index];
    }
    slider.value=time;
    slider.style.setProperty('--progress',100*time/duration+'%');
    slider.setAttribute('aria-valuetext',Math.round(time)+' of '+duration+' seconds');
    mode=time>=start[lastStep]&&area.targets.length?(exploring?'click':''):
      time>=goalLead+23.89?(exploring?'focus':'add'):
      time>=goalLead+19.1&&time<start[focusStep]?(exploring?'outline':'branch'):'';
    buildHits();
    scene.render(time,area,target,exploring);
  }
  function tick(now) {
    frame=0;
    if(last)time+=Math.min(.12,(now-last)/1000);
    last=now;
    if(time>=duration){
      // Keep a manually explored result open so the visitor can inspect it.
      if(exploring||reduce.matches){time=duration;active=false;sync()}
      else time-=duration;
    }
    update();
    if(active&&visible&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  function sync() {
    if(frame)cancelAnimationFrame(frame);
    last=0;frame=0;
    readout.setAttribute('aria-live',active&&!exploring?'off':'polite');
    play.dataset.mode=active?'pause':time>=duration?'restart':'play';
    const text=(active?'Pause':time>=duration?'Replay':'Play')+' screen perception';
    play.setAttribute('aria-label',text);
    play.title=text;
    if(active&&visible&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  function seek(i) {
    if(i<outlineStep&&exploring)setExplore(false);
    active=false;time=i===lastStep?duration:still[i];
    sync();update();
    if(i>=focusStep)describeTarget();
  }
  function restart() {
    setExplore(false);time=0;active=true;sync();update();
  }
  function init() {
    if(!picture.naturalWidth)return;
    root.classList.add('is-ready');
    picture.hidden=true;canvas.hidden=false;controls.hidden=false;
    fit();
    play.addEventListener('click',()=>{
      if(time>=duration){restart();return}
      active=play.dataset.mode!=='pause';sync();update();
    });
    inspect.addEventListener('click',()=>{
      const step=index===focusStep?focusStep:outlineStep;
      setExplore(!exploring);
      seek(step);
    });
    canvas.addEventListener('click',()=>play.click());
    slider.addEventListener('input',()=>{
      active=false;
      time=slider.valueAsNumber;
      if(exploring&&time<start[outlineStep])setExplore(false);
      sync();update();
    });
    back.addEventListener('click',()=>{
      const i=mode==='click'?focusStep:outlineStep;
      seek(i);slider.focus({preventScroll:true});
    });
    picker.addEventListener('change',()=>selectArea(screenAreas.find(item=>item.ref===picker.value)));
    picker.addEventListener('focus',()=>{if(active)seek(index)});
    reduce.addEventListener('change',()=>{if(reduce.matches){active=false;sync()}});
    document.addEventListener('visibilitychange',sync);
    new ResizeObserver(fit).observe(canvas);
    function onVisibility(inView){visible=inView;sync()}
    if(typeof figures!=='undefined')figures.observe(canvas,onVisibility);
    else new IntersectionObserver(([entry])=>onVisibility(entry.isIntersecting)).observe(canvas);
  }
  if(picture.complete)init();
  else picture.addEventListener('load',init,{once:true});
}
if(typeof document!=='undefined')document.querySelectorAll('[data-perception]').forEach(setupPerception);
if(typeof module!=='undefined'){
  module.exports=perceptionScene;
  module.exports.areas=screenAreas;
  module.exports.screenPoint=screenPoint;
}
