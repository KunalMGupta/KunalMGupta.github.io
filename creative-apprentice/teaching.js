(() => {
'use strict';
// One clock drives the browser figure, the phone layout and the exported film.
// The card edits condense the first three saved revisions of the MetaHuman materials skill.
function teachingScene(ctx, compact, photos, [intro, ...chapters], movie=false) {
  const W=compact?520:1080,H=compact?626:456;
  const paper='#faf9f5',ink='#202832',slate='#586674',blue='#185bb0',ochre='#9b541e',green='#16735e';
  const ivory='#fffefb',rule='#d9dddc';
  const max=x=>Math.min(1,Math.max(0,x)),mix=(a,b,k)=>a+(b-a)*k;
  const ease=k=>k*k*(3-2*k);
  const inAt=(t,a,b)=>ease(max((t-a)/(b-a)));
  const span=(t,a,b,c,d)=>inAt(t,a,b)*(1-inAt(t,c,d));
  // Give both actors a full introduction before playing the original exchange.
  const extraReadingTime=1.5;
  let t, clock;
  const age=i=>clock-chapters[i][0];
  function veil(op,fn){
    if(op<=0)return;
    ctx.save();ctx.globalAlpha*=max(op);fn();ctx.restore()
  }
  function local(x,y,s,fn){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);fn();ctx.restore()
  }
  function rect(x,y,w,h,r=0,fill=null,edge=null,lw=1.4){
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    if(edge){ctx.strokeStyle=edge;ctx.lineWidth=lw;ctx.stroke()}
  }
  function dot(x,y,r,fill,stroke=null,sw=1.5){
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=sw;ctx.stroke()}
  }
  function path(pts,c=ink,lw=1.5,fill=null){
    ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.stroke()
  }
  function words(s,x,y,size=24,color=ink,weight=500,align='left',font='system-ui, -apple-system, sans-serif',bound=9999){
    ctx.font=(Math.round(weight/100)*100)+' '+size+'px '+font;
    ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle';
    ctx.fillText(s,x,y,bound)
  }
  // Quote the whole turn, including when a line break separates two sentences.
  // Fit both lines together so the speaker's type stays consistent.
  function dialogue(text,x,y,size,bound,align='left',leading=0){
    const lines=Array.isArray(text)?text.slice():[text];
    lines[0]='“'+lines[0];
    lines[lines.length-1]+='”';
    ctx.font='italic '+size+'px Georgia, serif';
    const width=Math.max(...lines.map(s=>ctx.measureText(s).width));
    if(width>bound)ctx.font='italic '+(size*bound/width)+'px Georgia, serif';
    ctx.fillStyle=ink;ctx.textAlign=align;ctx.textBaseline='middle';
    lines.forEach((s,i)=>ctx.fillText(s,x,y+i*leading,bound))
  }
  function photo(name,x,y,w,h,r=8,zoom=1,cx=.5,cy=.5){
    const im=photos[name],scale=Math.max(w/im.width,h/im.height)*zoom;
    const sw=w/scale,sh=h/scale;
    const sx=Math.max(0,Math.min(im.width-sw,cx*im.width-sw/2));
    const sy=Math.max(0,Math.min(im.height-sh,cy*im.height-sh/2));
    ctx.save();rect(x,y,w,h,r);ctx.clip();
    ctx.drawImage(im,sx,sy,sw,sh,x,y,w,h);ctx.restore();
  }
  // Figure 2 illustrated actions. Use the same source for the chapter scenes,
  // the speaker poses and the smaller portraits throughout the lesson.
  function portrait(x,y,size,artist){
    const [img,sx,sy,sw,sh]=artist?[photos.review,0,17,183,186]:[photos.reflection,13,110,149,149];
    ctx.save();
    ctx.beginPath();ctx.arc(x,y,size/2,0,Math.PI*2);ctx.clip();
    if(!artist){ctx.beginPath();ctx.rect(x-size/2,y-size*.455,size,size);ctx.clip()}
    ctx.drawImage(img,sx,sy,sw,sh,x-size/2,y-size/2,size,size);
    ctx.restore()
  }
  function pose(cx,cy,h,role){
    // Frame each figure in the original 540 x 360 composition. Only clip
    // adjacent objects (the sculpting display and the other character).
    const poses={
      Artist:['review',0,20,184,305,[[0,0],[183,0],[183,214],[162,232],[158,360],[0,360]]],
      Articulation:['articulation',42,106,218,249,[[0,0],[224,0],[219,266],[228,273],[235,284],[245,289],[249,292],[256,360],[0,360]]],
      Reflection:['reflection',10,116,183,231,[[0,115],[119,115],[170,141],[191,236],[191,360],[0,360]]],
      Question:['reflection',10,12,220,335,[[0,0],[231,0],[207,110],[188,141],[193,360],[0,360]]]
    };
    const [name,x,y,w,ht,edge]=poses[role];
    const scale=h/ht;
    local(cx-w*scale/2,cy-h/2,scale,()=>{
      ctx.translate(-x,-y);
      ctx.beginPath();
      for(const [xx,yy] of edge)ctx.lineTo(xx,yy);
      ctx.closePath();ctx.clip();
      ctx.drawImage(photos[name],0,0,540,360);
    })
  }
  function who(name,x,y,isArtist=true,size=20){
    portrait(x+19,y,39,isArtist);
    words(name,x+48,y,size,isArtist?ochre:blue,620);
  }
  function lock(x,y){
    rect(x-9,y-1,18,13,2,null,blue,2);
    ctx.beginPath();ctx.arc(x,y-2,6,Math.PI,2*Math.PI);ctx.lineWidth=2;ctx.strokeStyle=blue;ctx.stroke();
    dot(x,y+5,1.55,blue);
  }
  function focusRing(x,y,p,c=blue){
    if(p<=0||p>=1)return;
    veil(1-p,()=>{dot(x,y,9+28*p,c+'22',ivory,5);dot(x,y,9+28*p,null,c,2.3)});
  }
  function pointer(x,y,p){
    local(x,y,1-.16*Math.sin(Math.PI*p),()=>{
       path([[0,0],[1,24],[7,18],[12,29],[17,27],[12,16],[21,15],[0,0]],ivory,2,ink)
    })
  }
  // A thumbnail or a comment moves into exactly the field it changes.
  function tile(idx,x,y,k=1){
    local(x,y,k,()=>{
      if(idx===0){
        photo('picker',-28,-25,56,50,6,1.66,.693,.413)
      }else if(idx===1){
        photo('picker',-28,-25,56,50,6,3.07,.351,.293)
      }else{
        photo('red',-29,-25,28,50,4,1.12,.5,.34);
        photo('studio',1,-25,28,50,4,1.12,.5,.34)
      }
    });
  }
  function carry(a,b,idx,origin,dest){
    const k=inAt(age(idx===2?1:0),a,b);
    if(!k||k===1)return;
    // The phone layout has a narrow margin to the left of the card. Route the
    // example through that space so it never sweeps across the written rules.
    let x,y,scale;
    if(compact){
      const turn=idx===2?124:148;
      const depart=inAt(k,0,.36),arrive=inAt(k,.83,1);
      x=mix(mix(origin[0],13,depart),dest[0],arrive);
      y=mix(origin[1],turn,inAt(k,0,.37))+
        (dest[1]-turn)*inAt(k,.34,.94);
      scale=1-.635*depart+.635*arrive;
    }else{
      const curve=(start,a,b,end)=>start*(1-k)**3+3*a*k*(1-k)**2+3*b*(1-k)*k*k+end*k**3;
      const [ax,ay,bx,by]=[[428,118,502,228],[248,218,488,292],[310,127,509,236]][idx];
      x=curve(origin[0],ax,bx,dest[0]);
      y=curve(origin[1],ay,by,dest[1]);
      scale=1+(idx===2?.1:.26)*Math.sin(Math.PI*k)
    }
    veil(inAt(k,0,.17)*(1-inAt(k,.94,1)),()=>{
      local(x,y,scale,()=>{
        rect(-31,-28,62,56,8,ivory,'#95b8dc',1.6);
        tile(idx,0,0);
      });
    });
  }

  const art=['demonstration','reflection','review','practice'];
  const overviewLines=[
    ['The artist shows what', 'to look for and why.'],
    ['The apprentice asks', 'how to test its judgment.'],
    ['The artist spots a mistake.', 'The apprentice revises.'],
    ['The apprentice takes on', 'more of the workflow.']
  ];
  // Keep all four actions readable even when the page opens paused. Let
  // attention pass from one illustration to the next in reading order.
  function overview(time){
    const duration=chapters[0][0]-intro[0];
    const beat=(duration-.7)/4;
    veil(1-inAt(time,duration-.42,duration),()=>{
      // The browser already places the method heading above this frame.
      if(movie)words('Four teaching instruments',W/2,compact?42:56,compact?37:46,ink,500,'center','Georgia, serif',W-25);
      for(let i=0;i<4;i++){
        const cx=compact?130+260*(i%2):135+270*i;
        const baseline=compact?181+286*Math.floor(i/2):movie?251:209;
        const u=time/beat-i, k=span(u,-.14,.08,.82,1.06);
        const w=(compact?193:movie?207:229)+k*9;
        ctx.drawImage(photos[art[i]],cx-w/2,baseline-w*2/3,w,w*2/3);
        words(chapters[i][2],cx,baseline+35,compact?22:23,ink,620,'center',undefined,compact?245:259);
        for(let j=0;j<2;j++){
          words(overviewLines[i][j],cx,baseline+74+j*26,compact?20:19,slate,450,'center',undefined,compact?238:254);
        }
        veil(k,()=>rect(cx-23,baseline+131,46,3,1.5,blue));
      }
    });
  }
  // Use the same figures in the overview, the chapter openings and dialogue.
  // The card remains visible between chapters so the reader can track edits.
  function instrument(i){
    const elapsed=age(i)+extraReadingTime, first=i===0;
    if(elapsed<0||elapsed>=extraReadingTime+2.56)return;
    const alpha=inAt(elapsed,0,.3)*(1-inAt(age(i),2.23,2.56));
    const cx=first||compact?W/2:240;
    const cy=compact?(first?326:150):first?261:241;
    const lines=[
      ['The artist shows why lighting comes first.', 'The apprentice turns that judgment into a rule.'],
      ['The apprentice spots a color shift.', 'The artist shows how to test it.'],
      ['The artist spots a lighting mismatch.', 'The apprentice revises its skill card.'],
      ['The artist steps back as the apprentice', 'learns to plan and check its own work.']
    ][i];
    veil(alpha,()=>local(cx,cy+7*(1-inAt(elapsed,0,.46)),1,()=>{
      const w=first?260:compact?165:200;
      ctx.drawImage(photos[art[i]],-w/2,-w*2/3-31,w,w*2/3);
      words(chapters[i][2],0,10,first?51:43,ink,500,'center','Georgia, serif',compact?486:460);
      const size=first&&!compact?25:22;
      lines.forEach((line,j)=>words(line,0,62+j*(size+8),size,slate,450,'center',undefined,first&&!compact?760:compact?488:467))
    }))
  }
  // Field 1 comes from the demonstration, field 3 from Q&A. The critique
  // replaces the first instruction without disturbing the rest of the card.
  const cardX=compact?18:558,cardW=484;
  const yAt=c=>compact?mix(304,282,c):mix(84,46,c);
  const rowY=[144,218,292];
  const addCheck=()=>inAt(age(1),13.14,14.2);
  function writeLine(s,x,y,progress,color=ink,size=23,limit=350){
    if(progress<=0)return 0;
    ctx.save();
    if(progress<1){rect(x-3,y-24,(limit+6)*progress,50);ctx.clip()}
    words(s,x,y,size,color,500,'left',undefined,limit);
    const width=progress===1?Math.min(limit,ctx.measureText(s).width):0;
    ctx.restore();
    return width;
  }
  function sheet(isEnd=false) {
    const qa=age(1), critique=age(2), independent=age(3);
    const h=262+78*addCheck();
    const newCheck=span(qa,13.76,14.27,16.42,16.96);
    const newLight=span(critique,7.37,8.02,10.53,11);
    const inspect=span(qa,2.9,3.35,6.13,6.52);
    const confirmed=span(critique,12.65,13.16,16.5,16.99);
    const revision=qa<14.18?'v1':critique<8.17?'v2':'v3';
    rect(0,4,cardW,h,12,'#3b4b560a');
    rect(0,0,cardW,h,12,ivory,'#bcc9cf',1.55);
    rect(26,-.5,68,3,1.5,blue);
    if(isEnd){
      lock(37,33); words('Reusing the skill card',60,34,19,blue,600)
    }else{
      portrait(43,33,40,false);
      words('Apprentice’s skill card',72,34,20,blue,600)
    }
    words(revision,455,34,19,slate,500,'right','ui-monospace, Menlo, monospace');
    words('Skin tone & freckles',26,77,32,ink,630,'left',undefined,425);
    path([[26,105],[458,105]],rule,1.35);
    const lightPulse=isEnd?span(independent,28.1,28.8,33.75,34.42):span(independent,3.5,3.93,4.54,4.98);
    const highlight=(i,a,c)=>veil(a,()=>rect(14,rowY[i]-32,456,64,7,c));
    highlight(0,span(t,10.36,10.88,11.85,12.35)+newLight+lightPulse,'#e6f1fc');
    highlight(1,span(t,12.45,12.94,14.59,15.4)+span(independent,4.55,4.94,5.72,6.19),'#e6f1fc');
    highlight(2,newCheck,'#e6f1fc');
    // Reflection checks the instructions the apprentice had at practice
    // time. It can surface a question or confirm a step without an edit.
    highlight(0,inspect+confirmed,'#e4f4ee');
    veil(inspect*inAt(qa,4.4,4.88),()=>{
      dot(443,141,8,ivory,green,2);
      path([[449,147],[456,154]],green,2.6)
    });
    veil(confirmed*inAt(critique,13.42,13.78),()=>{
      dot(446,144,13,green);
      checkMark(446,144,inAt(critique,13.58,14.08),ivory,.94)
    });
    const times=[10.82,12.9,chapters[1][0]-chapters[0][0]+14.22];
    for(let i=0;i<3;i++){
      const k=inAt(t,times[i]-.13,times[i]+.22);
      if(i<2)veil(1-k,()=>{
        rect(27,rowY[i]-25,56,50,6,'#f2f3f1');
        rect(102,rowY[i]-5,i?254:205,10,5,'#f2f3f1')
      });
      if(!k)continue;
      const y=rowY[i];
      veil(k,()=>tile(i,55,y));
      const p=inAt(t,times[i],times[i]+1.08);
      if(i===0){
        veil(1-inAt(critique,7.84,8.29),()=>{
          const width=writeLine('Try different lights.',102,y,p);
          const del=inAt(critique,7.13,7.75);
          if(del>0)path([[100,y+1],[100+(width+4)*del,y-2]],ochre,2.15)
        });
        writeLine('Match the portrait’s lighting.',102,y,inAt(critique,8.17,9.43),confirmed>.1?green:lightPulse>.1||newLight>.1?blue:ink);
      }else if(i===1){
        writeLine('Adjust skin tone and freckles.',102,y,p)
      }else{
        writeLine('Check each view against',102,y-13,max(p*1.85),newCheck>.1?blue:ink);
        writeLine('the reference portrait.',102,y+14,max((p-.53)*2.15),newCheck>.1?blue:ink)
      }
    }
  }

  // Teacher input, the apprentice's own rule, and its check against practice
  // share the same space. Keep only the current speaker on screen.
  function voice(clock,start,end,role,lines,action=role){
    const entering=inAt(clock,start,start+.34);
    const artist=role==='Artist',reflecting=role==='Reflection';
    const x=compact?111:135,base=compact?193:335;
    const tone=artist?ochre:reflecting?green:blue;
    veil(entering*(1-inAt(clock,end-.24,end)),()=>{
      const y=base+(1-entering)*5;
      pose(compact?58:69,y+(compact?29:35),compact?87:121,action);
      const name=artist?'Teacher':'Apprentice';
      words(name,x,y,compact?21:22,artist?ochre:blue,620);
      const label=artist?(age(2)<0?'Response':'Critique'):role;
      if(label){
        const sep=x+ctx.measureText(name).width+17;
        dot(sep,y,2.6,'#83919b');
        words(label,sep+16,y,compact?22:23,tone,650);
      }
      dialogue(lines,x,y+(compact?33:39),compact?23:24,compact?393:390,'left',compact?30:33);
    });
  }
  // The moving line links the card to its evidence. Blue adds a rule,
  // green brings that rule back to the attempt for comparison.
  function connect(clock,a,b,row,read=false){
    if(compact||clock<=a||clock>=b)return;
    const k=inAt(clock,a,b), y=yAt(addCheck())+rowY[row];
    const x0=read?cardX-12:484, x1=read?484:cardX-12;
    const tone=read?green:blue,dir=read?-1:1;
    veil(span(k,0,.18,.79,1),()=>{
      path([[x0,y],[x1,y]],tone+'70',1.8);
      path([[x1-6*dir,y-5],[x1,y],[x1-6*dir,y+5]],tone,2);
      dot(mix(x0,x1,k),y,4,tone)
    })
  }
  function demo(){
    const settle=inAt(t,8.04,8.86);
    const w=mix(compact?486:606,compact?263:440,settle);
    const h=mix(compact?307:382,compact?166:278,settle);
    const x=mix((W-w)/2,compact?128.5:23,settle);
    const y=mix((H-h)/2+16,compact?4:15,settle);
    const artistY=y-(compact?27:30);
    veil(1-inAt(t,7.99,8.27),()=>{
      who('Teacher',x,artistY,true,21);
      const cue=(line,opacity)=>veil(opacity,()=>{
        dialogue(line,x+w,artistY,compact?21:23,w-133,'right')
      });
      cue('Shadows can make skin look darker.',1-inAt(t,5.26,5.51));
      cue('I check the light before I adjust the tone.',inAt(t,5.42,5.68));
    });
    const shift=inAt(t,5.62,6.48),press=inAt(t,6.35,7.08);
    photo('picker',x,y,w,h,8,1,.5,.41);
    veil(1-inAt(t,5.22,5.62),()=>photo('before',x,y,w,h,8,1,.5,.41));
    veil(span(t,7.28,7.68,8.12,8.78),()=>photo('demo',x,y,w,h,8,1,.5,.41));
    veil(span(t,5.48,5.85,7.05,7.32),()=>{
      const xp=x+w*(.51-.2*shift),yp=y+h*(.28+.01*shift);
      focusRing(xp,yp,press,ochre);pointer(xp,yp,press);
    });
    voice(t,8.69,15.45,'Articulation',
      ['I’ll try a few lights before I change', 'the skin tone or freckles.']);
    const face=[x+w*.695,y+h*.422],picker=[x+w*.31,y+h*.27];
    const crop=(pt,cw,ch,alpha)=>veil(alpha,()=>{
      rect(pt[0]-cw/2,pt[1]-ch/2,cw,ch,7,null,ivory,3.4);
      rect(pt[0]-cw/2,pt[1]-ch/2,cw,ch,7,null,blue,1.6)
    });
    crop(face,w*.28,h*.57,span(t,9.24,9.8,10.21,10.85));
    crop(picker,w*.155,h*.15,span(t,11.52,11.92,12.32,12.94));
    return [face,picker]
  }

  // Compare the same evidence across successive turns. In the critique,
  // keep the artist's demo fixed while a later practice attempt wipes in.
  function comparison(critique){
    const clock=age(critique?2:1);
    const y=compact?5:12,w=compact?162:203,h=compact?134:252;
    const left=compact?76:23,gap=compact?44:33,right=left+w+gap;
    const caption=(x,line,alpha=1)=>veil(alpha,()=>{
      words(line,x+w/2,y+h+21,20,slate,500,'center');
    });
    if(critique){
      photo('demo',left,y,w,h,8,compact?1.2:1.14,compact?.725:.685,.38);
      caption(left,'Teacher’s demo');
      photo('red',right,y,w,h,8,1.36,.5,compact?.34:.402);
      const change=inAt(clock,10.94,12.56);
      if(change>0){
        ctx.save();
        rect(right,y,w*change,h,0);ctx.clip();
        photo('portrait',right,y,w,h,8,1.13,.5,.355);
        ctx.restore();
      }
      if(change>0&&change<1){
        path([[right+w*change,y+2],[right+w*change,y+h-2]],ivory,2);
        dot(right+w*change,y+h*.52,6,ivory,blue,1.6)
      }
      caption(right,'Red Lantern',1-inAt(change,.12,.47));
      caption(right,'Portrait',inAt(change,.51,.86));
    }else{
      const studio=inAt(clock,2.78,3.28);
      photo('red',left,y,w,h,8,1.36,.5,compact?.34:.402);
      caption(left,'Red Lantern');
      veil(studio,()=>{
        photo('studio',right,y,w,h,8,1.36,.5,compact?.34:.402);
        caption(right,'Studio')
      });
      // Outline the hair in both practice views when the card leaves
      // the source of the red tint unresolved.
      veil(span(clock,3.39,3.91,8.24,8.88),()=>{
        for(const x of [left,right]){
          const by=y+(compact?12:27);
          rect(x+w*.228,by,w*.544,compact?30:44,6,null,'#20283380',4);
          rect(x+w*.228,by,w*.544,compact?30:44,6,null,ivory,2)
        }
      });
    }
    return [left+w+gap*.5,y+h*.52]
  }
  function ask(){
    const q=age(1),origin=comparison(false);
    connect(q,2.96,4.2,0,true);
    voice(q,2.92,6.23,'Reflection',
      ['The same hair looks red in one', 'light and brown in the other.']);
    voice(q,6.19,9.26,'Question',
      ['Help me decide whether to', 'change the hair color.']);
    voice(q,9.22,12.93,'Artist',
      ['Keep the hair color fixed. Compare', 'both views with the portrait.']);
    voice(q,12.89,16.99,'Articulation',
      ['I’ll check for a color mismatch', 'that shows up in both views.']);
    return origin
  }
  function review(){
    const c=age(2);
    comparison(true);
    voice(c,2.91,6.23,'Artist',
      ['The portrait is brighter.', 'Match its lighting first.']);
    voice(c,6.19,10.89,'Articulation',
      ['I’ll match the light so I don’t mistake', 'a shadow for darker skin.']);
    connect(c,6.97,8.25,0);
    voice(c,10.85,12.86,'',
      ['I’ll try the Portrait preset.'],'Reflection');
    connect(c,12.65,13.98,0,true);
    voice(c,12.82,16.99,'Reflection',
      ['The brightness is much closer.', 'Now I can judge the skin tone.']);
  }
  // The artist sets a narrow exercise. The apprentice turns the learned
  // order of operations into a plan before taking on a longer assignment.
  function exercise(age) {
    const x=compact?30:24, y=compact?26:72;
    const planY=compact?119:198;
    who('Teacher',x,y,true,21);
    dialogue('Start by matching the skin tone.',x,y+39,27,460);
    veil(inAt(age,.84,1.3),()=>who('Apprentice’s plan',x,planY,false,21));
    const faces=compact?[142,377]:[120,366], lineY=planY+(compact?63:85);
    for(let i=0;i<2;i++){
      const p=inAt(age,1.27+i*.93,1.91+i*.93);
      veil(p,()=>{
        const cy=lineY+7*(1-p);
        tile(i,faces[i],cy,compact?1.27:1.74);
        words(i?'Adjust skin tone':'Match lighting',faces[i],cy+(compact?55:73),23,ink,500,'center')
      });
    }
    const a=inAt(age,1.84,2.34);
    veil(a,()=>{
      const x0=faces[0]+(compact?65:73),x1=mix(x0,faces[1]-(compact?65:73),a);
      path([[x0,lineY],[x1,lineY]],blue,2.3);
      path([[x1-8,lineY-6],[x1,lineY],[x1-8,lineY+6]],blue,2.3)
    })
  }

  // Each row runs through the same four portrait stages. A gold marker is a
  // real pause in the animation. Removing one joins two stretches of work.
  // These timings are illustrative, not measured runtimes or study results.
  const passes=[
    {start:0,   lead:1.29, travel:3.02, stop:.84, gates:[1,2,3],
     speech:'Show me each stage before you move on.',label:'3 check-ins'},
    {start:7.5, lead:1.06, travel:3.04, stop:1.02, gates:[2],
     speech:'This time, show me your work halfway through.',label:'1 check-in'},
    {start:13.5,lead:1.60, travel:3.12, stop:0, gates:[],
     speech:'I’ll plan all four stages and check my own work.',label:'No check-ins'}
  ];
  function progressAt(age,pass){
    const u=age-pass.start-pass.lead;
    let portion=0,hold=0,at=0;
    const count=pass.gates.length+1;
    const travel=pass.travel/count;
    for(let i=0;i<count;i++){
      const k=(u-i*(travel+pass.stop))/travel;
      portion+=ease(max(k))/count;
      const pause=(k-1)*travel;
      if(i<count-1&&pause>=0&&pause<pass.stop){
        at=pass.gates[i];hold=pause/pass.stop;
      }
    }
    return {portion,hold,at,done:u>=pass.travel+(count-1)*pass.stop}
  }
  function checkMark(x,y,k,color,size=1){
    if(k<=0)return;
    local(x,y,size,()=>{
      const a=max(k/.36),b=max((k-.36)/.64);
      const points=[[-7,0],[-7+5*a,5*a]];
      if(b)points.push([-2+10*b,5-11*b]);
      path(points,color,2.85)
    })
  }
  function reviewStop(x,y,reached,holding,k){
    const c=holding||reached?ochre:'#b98354';
    if(holding) {
      const ripple=inAt(k,0,.86);
      veil(1-ripple,()=>dot(x,y,20+14*ripple,null,'#de9e57',3))
    }
    const r=(compact?19:21)+(holding?1:0);
    dot(x,y,r,holding?'#fde5be':reached?'#fbefda':ivory,c,1.9);
    portrait(x,y,2*r-3,true);
    if(reached || (holding&&k>.52)){
      const amount=holding?inAt(k,.52,.92):1;
      veil(amount,()=>{
        dot(x+15,y+14,9.4,ochre,paper,1.5);
        checkMark(x+15,y+14,amount,ivory,.63)
      })
    }
  }
  function runner(x,y,finished){
    const r=compact?19:21;
    dot(x,y,r,finished?blue:'#e8f2ff',finished?paper:blue,2.3);
    if(finished)checkMark(x,y,1,ivory,1.2);
    else portrait(x,y,2*r-3,false)
  }
  function handoff(age){
    const first=compact?22:250, end=W-(compact?22:46),step=(end-first)/4;
    const iy=compact?121:66,iw=compact?102:151,ih=compact?128:148;
    const lineY=row=>compact?373+99*row:288+65*row;
    const active=age<passes[1].start?0:age<passes[2].start?1:2;
    const pass=passes[active],current=progressAt(age,pass);
    // Park the apprentice beside the artist at a review. Interpolate to
    // the next stop from that same point, including when the run resumes.
    function position(run,portion){
      const leg=portion*(run.gates.length+1);
      const i=Math.floor(leg);
      const stop=k=>k===0?first:k>run.gates.length?end:
        first+step*run.gates[k-1]-(compact?44:50);
      return mix(stop(i),stop(i+1),leg-i);
    }
    const actorIsArtist=active<2;
    const localAge=age-pass.start;
    const stateAlpha=inAt(localAge,0,.35)*(1-inAt(age,(passes[active+1]?.start??100)-.27,passes[active+1]?.start??100));
    // One line of dialogue hands the planning decision from the artist to
    // the apprentice. The role colors match the rest of the lesson.
    veil(stateAlpha,()=>{
      const x=compact?18:28,y=compact?22:26;
      who(actorIsArtist?'Teacher':'Apprentice',x,y,actorIsArtist,21);
      dialogue(pass.speech,compact?W/2:actorIsArtist?175:217,compact?76:y,
        compact?24:25,compact?483:620,compact?'center':'left');
    });
    if(!compact){
      const x=40,y=iy+51;
      runner(x,y,false);
      words('Apprentice',x+37,y,21,blue,590);
      reviewStop(x,y+57,false,false,0);
      words('Teacher review',x+37,y+57,21,ochre,590);
    }
    // Move the focus in sync with the blue agent. Completed rows remain
    // on screen, so all three levels can be compared in a single frame.
    const names=['Sculpt','Skin','Hair','Makeup'];
    const focus=(position(pass,current.portion)-first)/step;
    for(let i=0;i<4;i++){
      const x=first+(i+.5)*step, p=inAt(age,.05+i*.12,.53+i*.12);
      const enter=i?inAt(focus-i,-.06,.04):1;
      const level=enter*(1-inAt(focus-i,.94,1.04));
      const dim=(1-enter)*.61*stateAlpha;
      const glow=level*(1-inAt(focus,3.85,4))*stateAlpha;
      const photoY=iy+(1-p)*8-4*glow;
      veil(p,()=>{
        veil(1-dim,()=>photo('step'+(i+3),x-iw/2,photoY,iw,ih,8,1.08,.5,.425));
        veil(glow,()=>rect(x-iw/2-4,photoY-4,iw+8,ih+8,11,null,current.at?ochre:blue,2.6));
        words(names[i],x,iy+ih+25,compact?21:22,glow>.5?(current.at?ochre:blue):ink,glow>.5?650:500,'center')
      })
    }
    for(let row=0;row<=active;row++){
      const rowPass=passes[row],s=progressAt(age,rowPass);
      const y=lineY(row),show=inAt(age-rowPass.start,.11,.63);
      const full=row===active,alpha=full?1:.70;
      const cursor=position(rowPass,s.portion);
      const labelX=compact?20:24,labelY=compact?y-43:y;
      const track=full?blue:'#7397bc';
      veil(show,()=>{
        words(rowPass.label,labelX,labelY,compact?22:24,full?ink:slate,full?610:500);
        if(compact){
          words(['One stage at a time','Two stages at a time','Full plan'][row],W-20,labelY,20,
            full?slate:'#6e797e',500,'right')
        }
        // Extend the plan by one, two or four stages. Only reveal the next
        // stretch after the artist checks the previous one.
        const legs=rowPass.gates.length+1;
        let planned=0;
        for(let i=0;i<legs;i++){
          const go=rowPass.lead+i*(rowPass.travel/legs+rowPass.stop);
          planned+=inAt(age-rowPass.start,i?go-.23:.16,i?go+.18:go-.10)/legs;
        }
        ctx.save();
        ctx.setLineDash([3,8]);
        path([[first,y],[end,y]],'#dce1e5',2.4);
        path([[first,y],[mix(first,end,planned),y]],'#6291c6',3.4);
        ctx.restore();
        if(cursor>first)path([[first,y],[cursor,y]],track,full?6:4);
        if(s.at){
          const stop=first+step*s.at;
          path([[cursor,y],[mix(cursor,stop,inAt(s.hold,0,.3)),y]],ochre,3);
        }
        for(let i=1;i<4;i++){
          const x=first+step*i;
          if(rowPass.gates.includes(i)){
            const hold=s.at===i,passed=s.portion*4>i;
            veil(alpha,()=>reviewStop(x,y,passed,hold,s.hold));
          }else if(planned*4>=i)dot(x,y,4.5,cursor>=x?track:'#6291c6',paper,1)
        }
        if(s.done){
          dot(first,y,5.2,track);
          veil(alpha,()=>runner(end,y,true));
        }else{
          if(cursor>first+16)dot(first,y,5.2,track);
          runner(cursor,y,false);
        }
      })
    }
  }
  function application(t){
    const a=inAt(t,0.63,1.32);
    const x=compact?37:51,y=compact?5:14,w=compact?218:348,h=compact?266:424;
    const seq=[[0,'526'],[2.48,'5295'],[3.13,'5315'],[3.67,'5335'],[4.19,'534'],[4.83,'535'],[5.24,'536'],[5.7,'538'],[6.15,'546']];
    const key=seq.filter(([start])=>t>=start).at(-1)[1];
    veil(a,()=>{
      if(compact)photo('light'+key,x,y,w,h,8);
      else photo('light'+key,x+15,y,w,h,8);
      const label=t<3.6?'Studio':t<5.7?'Try Moonlight':'Back to Studio';
      if(compact){
        who('Apprentice',x+w+21,78,false,21);
        words('New portrait',x+w+21,127,25,ink,600);
        words(label,x+w+21,170,22,blue)
      }else{
        rect(x+34,y+16,191,38,19,'#fffefbf7');
        portrait(x+58,y+35,34,false);
        words('New portrait',x+145,y+35,19,ink,570,'center');
        const cy=y+h-37;
        const cw=177;
        rect(x+15+w*.5-cw*.5,cy-20,cw,40,20,'#fffefbf7');
        words(label,x+15+w*.5,cy,21,blue,610,'center')
      }
    });
    const signal=span(t,1.24,1.6,2.42,2.84);
    veil(signal,()=>{
      const k=inAt(t,1.2,2.9);
      if(!compact){
        const x0=cardX-11,x1=430,sy=yAt(1)+144;
        path([[x0,sy],[x1,sy]],'#9bb9d5',1.8);
        path([[x1+9,sy-6],[x1,sy],[x1+9,sy+6]],blue,2);
        dot(mix(x0,x1,k),sy,4,blue)
      }
    });
  }
  function draw(time) {
    clock=time-extraReadingTime;
    t=age(0);
    ctx.save();
    ctx.lineJoin='round';ctx.lineCap='round';ctx.imageSmoothingEnabled=true;
    ctx.fillStyle=paper;ctx.fillRect(0,0,W,H);
    if(time<chapters[0][0]){overview(time);ctx.restore();return}
    for(let i=0;i<chapters.length;i++)instrument(i);
    const qa=age(1),critique=age(2),independent=age(3);
    let origin,question;
    veil(span(t,2.48,2.82,15.12,15.5),()=>{origin=demo()});
    veil(span(qa,2.48,2.89,16.63,17),()=>{question=ask()});
    veil(span(critique,2.48,2.88,16.63,17),review);
    const create=inAt(t,8.58,9.05);
    veil(span(independent,2.5,2.92,6.01,6.52),()=>exercise(independent-2.5));
    const shrink=inAt(independent,6.1,6.74),expand=inAt(independent,26.85,27.67);
    const away=shrink-expand;
    if(create>0&&away<1){
      const s=mix(1,.95,away);
      const x=cardX+cardW*.5*(1-s),y=yAt(addCheck())+170*(1-s);
      veil(create*(1-away),()=>local(x,y+14*(1-create),s,()=>sheet(independent>26.5)));
    }
    if(origin){
      carry(9.8,10.85,0,origin[0],[cardX+55,yAt(0)+144]);
      carry(11.91,12.94,1,origin[1],[cardX+55,yAt(0)+218])
    }
    if(question)carry(13.18,14.28,2,question,[cardX+55,yAt(1)+292]);
    veil(span(independent,6.56,7.1,26.46,27),()=>handoff(independent-6.5));
    if(independent>=26.95)application(independent-26.5);
    ctx.restore();
  }
  return {width:W,height:H,draw};
}
if(typeof module!=='undefined')module.exports=teachingScene;

const {chapters,lessons} = {"title": "How artists teach an apprentice", "end": 99, "chapters": [[0, 7.8, "Overview", "An artist teaches a computer-use agent through four instruments of pedagogy. The artist demonstrates a task, answers the apprentice’s questions, reviews its work and gradually gives it longer tasks to complete independently."], [9, 25.05, "Demonstration", "The artist explains that shadows can make skin look darker. The apprentice puts the lesson into its own words and creates a skill card. First try different lights, then adjust skin tone and freckles."], [26, 43.52, "Q&A", "The same hair looks red under Red Lantern and brown under Studio. The apprentice asks how to decide whether to change the color. The artist suggests keeping the hair color fixed and comparing both views with the reference portrait. The apprentice adds that test to the card."], [44.5, 61.4, "Critique", "The artist points out that Red Lantern is darker than the reference. The apprentice replaces its first instruction with a more precise rule to match the portrait’s lighting. It tries the Portrait preset and sees a closer match in brightness."], [63, 90.12, "Scaffolding and fading", "The apprentice starts with a skin tone exercise. The artist reviews each stage, then checks in only halfway through. The apprentice goes on to plan and check all four stages independently. For a new portrait, it reuses the lighting rule to compare Studio and Moonlight."]], "lessons": [{"id": "demonstration", "title": "Demonstration", "art": "demonstration", "start": 13.4, "stop": 25.53, "poster": 24.55, "line": "The artist shows why lighting comes first. The apprentice turns that judgment into a rule on its skill card."}, {"id": "questions", "title": "Q&A", "art": "reflection", "start": 30.41, "stop": 44.08, "poster": 35.4, "line": "The apprentice asks how to judge a color shift. The artist gives it a test to add to the card."}, {"id": "critique", "title": "Critique", "art": "review", "start": 48.91, "stop": 62.56, "poster": 50.8, "line": "The artist spots a lighting mismatch. The apprentice revises its rule and tests it on the same face."}, {"id": "independence", "title": "Scaffolding and fading", "art": "practice", "start": 67.46, "stop": 99, "poster": 90.1, "line": "The artist gradually steps back. The apprentice plans all four stages and applies its skill card to a new portrait."}]};
const sources = {"articulation": "teaching/articulation.svg?v=b4161965ca", "before": "teaching/before.jpg?v=d07dd2ef32", "demo": "teaching/demo.jpg?v=1c833f1330", "demonstration": "teaching/demonstration.svg?v=57d9098bed", "light526": "teaching/light526.jpg?v=f772ee0184", "light5295": "teaching/light5295.jpg?v=8478d7d4f8", "light5315": "teaching/light5315.jpg?v=90e2da948e", "light5335": "teaching/light5335.jpg?v=a2697cc7e8", "light534": "teaching/light534.jpg?v=e5159b7b5b", "light535": "teaching/light535.jpg?v=4cd9a76ec9", "light536": "teaching/light536.jpg?v=d7abc0b4d6", "light538": "teaching/light538.jpg?v=92346cc846", "light546": "teaching/light546.jpg?v=5518480aff", "picker": "teaching/picker.jpg?v=a572c55bc5", "portrait": "teaching/portrait.jpg?v=af2f298651", "practice": "teaching/practice.svg?v=abcc299f45", "red": "teaching/red.jpg?v=b762e41e58", "reflection": "teaching/reflection.svg?v=b43dfc48de", "review": "teaching/review.svg?v=934aade375", "step3": "teaching/step3.jpg?v=cf3606aed4", "step4": "teaching/step4.jpg?v=e9dfc7cfde", "step5": "teaching/step5.jpg?v=1c435aab58", "step6": "teaching/step6.jpg?v=33da352b86", "studio": "teaching/studio.jpg?v=5840b9063d"};
const photos = {};
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const requested = new URLSearchParams(location.search).get('chapter');

function mount(root, cut) {
  const {start,stop,poster,title} = cut;
  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const toggle = root.querySelector('button');
  const slider = root.querySelector('input');
  let time = start, preview = true, playing = !reduced.matches;
  let token = 0, stamp = 0, scene, visible = false;

  function paint() {
    const position = (time-start)/(stop-start);
    slider.value = Math.round(position*1000);
    slider.style.setProperty('--progress', (position*100)+'%');
    slider.setAttribute('aria-valuetext',Math.round(100*position)+'%');
    scene.draw(preview ? poster : time);
  }
  function fit() {
    if(!canvas.clientWidth)return;
    scene = teachingScene(ctx, canvas.clientHeight > canvas.clientWidth, photos, chapters);
    const scale = Math.max(1.5, Math.min(devicePixelRatio || 1, 3));
    canvas.width = Math.round(canvas.clientWidth*scale);
    canvas.height = Math.round(canvas.clientHeight*scale);
    ctx.setTransform(canvas.width/scene.width,0,0,canvas.height/scene.height,0,0);
    paint();
  }
  function frame(now) {
    if(stamp)time += Math.min(.12,(now-stamp)/1000);
    stamp = now;
    if(time>=stop) {
      if(reduced.matches) {
        time = stop;
        playing = false;
        sync();
      } else time = start+(time-stop);
    }
    paint();
    if(playing)token = requestAnimationFrame(frame);
  }
  function sync() {
    cancelAnimationFrame(token);
    stamp = 0;
    toggle.dataset.mode = playing ? 'pause' : time>=stop ? 'restart' : 'play';
    toggle.title = (playing?'Pause':time>=stop?'Replay':'Play')+' '+title;
    toggle.setAttribute('aria-label',toggle.title);
    if(playing && visible && !document.hidden){
      preview = false;
      token = requestAnimationFrame(frame);
    }
  }
  canvas.hidden = false;
  root.querySelector('.lesson-view img').hidden = true;
  root.querySelector('.lesson-controls').hidden = false;
  fit();
  new ResizeObserver(fit).observe(canvas);
  toggle.addEventListener('click',()=>{
    playing = toggle.dataset.mode !== 'pause';
    if(time>=stop)time = start;
    preview = false;
    paint();
    sync();
  });
  canvas.addEventListener('click',()=>toggle.click());
  slider.addEventListener('input',()=>{
    playing = preview = false;
    time = start+(stop-start)*slider.valueAsNumber/1000;
    paint();
    sync();
  });
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',()=>{if(reduced.matches){playing = false;sync()}});
  figures.observe(canvas,inView=>{
    visible = inView;
    sync();
  });
}

// Decode the common paper artwork and screenshots only once across all players.
const section = document.getElementById('teaching');
if(requested==='independence' && location.hash==='#teaching'){
  window.addEventListener('load',()=>document.getElementById('independence').scrollIntoView(),{once:true});
}
const prepare = new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return;
  prepare.disconnect();
  Promise.all(Object.entries(sources).map(async ([key,src])=>{
    const image = new Image();
    image.src = src;
    await image.decode();
    photos[key] = image;
  })).then(()=>{
    lessons.forEach(cut=>mount(document.getElementById(cut.id),cut));
  },error=>{
    // Keep the four stills and accessible descriptions if an image fails.
    console.warn('Showing teaching stills instead of animations.',error);
  });
},{rootMargin:'700px 0px'});
prepare.observe(section);
})();
