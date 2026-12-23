(()=>{
'use strict';
// Real application frames. The queue is a schematic of dispatch, not a live log.
function poolScene(ctx,small,photos) {
  const W=small?520:1080,H=small?626:456,mid=W/2;
  const blue='#185bb0',mint='#157663',textInk='#202832',gray='#596776',line='#bcc9cf',base='#faf9f5';
  const limit=x=>Math.min(1,Math.max(0,x)), mix=(a,b,k)=>a+(b-a)*k;
  const ramp=(t,a,b)=>{const k=limit((t-a)/(b-a));return k*k*(3-2*k)};
  function fade(a,fn){if(a<=0)return;ctx.save();ctx.globalAlpha*=limit(a);fn();ctx.restore()}
  function group(x,y,k,fn){ctx.save();ctx.translate(x,y);ctx.scale(k,k);fn();ctx.restore()}
  function label(s,x,y,sz=19,c=textInk,weight=500,align='center'){
    ctx.fillStyle=c;ctx.font=weight+' '+sz+'px system-ui, -apple-system, sans-serif';ctx.textBaseline='middle';ctx.textAlign=align;ctx.fillText(s,x,y)
  }
  function box(x,y,w,h,r,f,c,lw=1.5){
    ctx.beginPath();ctx.roundRect(x,y,w,h,r);
    if(f){ctx.fillStyle=f;ctx.fill()}
    if(c){ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.stroke()}
  }
  function dot(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
  function path(pts,c,lw=1.6,f){
    ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    if(f){ctx.fillStyle=f;ctx.fill()}
    ctx.lineWidth=lw;ctx.strokeStyle=c;ctx.stroke()
  }
  function wire(a,b,k,col=blue,vertical=true,trail=true){
    const point=u=>[mix(a[0],b[0],vertical?u*u*(3-2*u):u),mix(a[1],b[1],vertical?u:u*u*(3-2*u))];
    const curve=p=>Array.from({length:33},(_,j)=>point(p*j/32));
    if(trail)path(curve(1),line,1.3);
    if(k<=0)return;
    path(curve(k),col+'aa',1.9);
    if(k<1){dot(...point(k),9,col+'24');dot(...point(k),4,col)}
  }
  // A VM stays on one host. Show the resources together inside each machine.
  function host(x,y,s,p){
    group(x,y,s,()=>{
      const rim='#8fa2af',metal='#f1f4f5',pin='#516d82';
      path([[-156,-36],[-144,-48],[168,-48],[156,-36],[-156,-36]],rim,1.3,'#e3e9eb');
      path([[156,-36],[168,-48],[168,22],[156,36],[156,-36]],rim,1.3,'#d2dce1');
      box(-156,-36,312,72,5,metal,rim);
      for(let i=0;i<3;i++)box(-144,-23+i*9,6,5,2,i===0?mint:'#bdcbd4');
      for(let i=0;i<5;i++)box(129+i*4,-19,1.7,38,1,'#98aab3');
      for(let i=0;i<3;i++){
        const x=(i-1)*84;
        box(x-37,-26,74,52,5,'#ffffff','#bfced4',1);
        fade(p,()=>box(x-37,-26,74,52,5,'#d5e9fbab',blue,1.25))
      }
      group(-84,0,1,()=>{
        for(let i=0;i<4;i++){
          for(let a=-9;a<=9;a+=6)path([[a,13],[a,18]],pin,2.15);
          ctx.rotate(Math.PI/2)
        }
        box(-13,-13,26,26,3,'#deebf3',pin,1.7);
        box(-8,-8,16,16,2,blue);
      });
      for(const y of [-9,9]){
        box(-22,y-6,44,12,1.5,'#a2d2c0',mint,1.35);
        for(let i=0;i<5;i++)box(-18+i*7.6,y-3.5,5.5,7,1,'#266f66');
        for(let i=0;i<11;i++)box(-18+i*3.4,y+6,1.6,2.6,0,pin)
      }
      group(84,0,1,()=>{
        box(-23,-13,47,26,3,'#e1eef6',pin,1.65);
        path([[-26,-17],[-23,-17],[-23,17]],pin,1.8);
        path([[-13,16],[5,16]],pin,2);
        for(const x of [-10,11]){
          dot(x,0,9.1,'#fafdff');
          for(let i=0;i<6;i++)group(x,0,1,()=>{
            ctx.rotate(i*Math.PI/3+p*.75);path([[1,2],[1,5],[-1,6]],blue,1.75)
          });
          dot(x,0,2,pin)
        }
      })
    })
  }
  const warm='#99601b',desk='#fffefb';
  function picture(key,x,y,w,h,r=6,zoom=1,cx=.5,cy=.5){
    const im=photos[key];
    const sc=Math.max(w/im.width,h/im.height)*zoom,sw=w/sc,sh=h/sc;
    const sx=Math.max(0,Math.min(im.width-sw,im.width*cx-sw/2));
    const sy=Math.max(0,Math.min(im.height-sh,im.height*cy-sh/2));
    ctx.save();box(x,y,w,h,r);ctx.clip();ctx.drawImage(im,sx,sy,sw,sh,x,y,w,h);ctx.restore();
  }
  function tick(x,y,c){
    path([[x-6,y],[x-2,y+4],[x+6,y-5]],c,2.3)
  }
  function bar(x,y,w,p,color,h=4){
    box(x,y,w,h,h/2,'#dbe3e6');if(p>0)box(x,y,w*limit(p),h,h/2,color)
  }
  // Keep the same desktops in place from the first host connection to the last assignment.
  const initial=[['material','Shade cube'],null,['grade','Grade video'],null];
  const queue=[
    {name:'Cut video',key:'edit',slot:1,send:6.90},
    {name:'Map texture',key:'map',slot:3,send:8.58},
    {name:'Sculpt face',key:'practice1',slot:0,send:12.15},
    {name:'Style hair',key:'ue590',slot:2,send:14.20}
  ];
  const available=[11.56,0,13.27,0],travel=1.24;
  const rail=small?332:674,cardW=small?174:366,cardH=small?128:83;
  const cardY=i=>small?60+i*140:55+i*96;
  const cx=small?249:469,cy=small?321:241,cw=small?104:166;
  const xy=i=>[rail,cardY(i)+cardH/2];
  function preview(i){
    const w=small?164:126;
    return {x:rail+5+w/2,y:cardY(i)+(small?5+w*9/32:cardH/2),w}
  }
  function number(n,x,y,color){
    box(x-17,y-14,34,28,6,color+'1d');
    label('0'+n,x,y,17,color,600)
  }
  function pool(t){
    const hx=small?126:211,s=small ? .70:1.04;
    const start=small?152:130,gap=small?172:122;
    label('Physical machines',hx,30,small?21:23,textInk,600);
    ['CPU','RAM','GPU'].forEach((name,i)=>label(name,hx+84*s*(i-1),small?84:69,small?17:18,gray,600));
    // Capacity is allocated per machine. This example has one, two and one VM respectively.
    for(let i=0;i<4;i++){
      const row=[0,1,1,2][i],y=start+row*gap;
      const at=.35+i*.25,flow=ramp(t,at,2.21+i*.25);
      const a=[hx+164*s,y-6*s],b=xy(i);
      wire(a,b,flow,blue,false);
      fade(ramp(flow,0,.20)*(1-ramp(flow,.80,1)),()=>{
        const x=mix(a[0],b[0],flow),y=mix(a[1],b[1],flow*flow*(3-2*flow));
        group(x,y,small ? .77:1.08,()=>{
          box(-16,-12,32,24,4,'#edf6ff',blue,1.7);
          path([[-15,-5],[15,-5]],blue,1.3);
          dot(-10,-8.5,1.2,blue)
        })
      })
    }
    for(let i=0;i<3;i++){
      const dt=t-i*.32;
      host(hx,start+gap*i,s,ramp(dt,.02,.42)*(1-ramp(dt,.58,1.42)));
    }
  }
  // Entry and exit are both physical motions. The oldest card always sits at the bottom.
  const enter=i=>4.66+i*.396,land=i=>enter(i)+.57-i*.067;
  function drop(t,distance){
    if(t<=0)return 0;
    if(t<1)return distance*t*t;
    return distance-Math.min(6,distance*.043)*Math.sin(Math.PI*limit((t-1)/.37))
  }
  function schedule(t){
    const qx=small?9:40,qw=small?166:272,step=small?70:67;
    const bottom=small?431:345,edge=bottom-step*3-40,depth=3*step+80;
    const px=small?7:13,pw=qw-px*2;
    const released=queue.filter(j=>t>=j.send+travel).length;
    const head=queue[released],busy=head&&t<available[head.slot],sending=head&&t>=head.send;
    const ink=busy?warm:blue;
    const dest=head?.slot;
    const flight=sending?limit((t-head.send)/travel):0;
    const inlet=[cx-cw/2,cy],outlet=[cx+cw/2,cy];
    const front=[qx+qw,bottom];
    const count=queue.filter((j,i)=>t>=enter(i)+.19&&t<j.send+.20).length;
    const canSend=head&&t>=land(released);
    // Light only the route the scheduler is using.
    fade(.68,()=>wire(front,inlet,0,blue,false));
    if(canSend&&!busy)fade(1-ramp(flight,.4,.66),()=>wire(front,inlet,ramp(flight,0,.4),blue,false,false));
    for(let i=0;i<4;i++){
      const selected=dest===i&&sending;
      fade(selected?1:.65,()=>wire(outlet,xy(i),selected?ramp(flight,.39,1):0,mint,false))
    }
    // The short dashed rails stay in place while work enters and leaves the queue.
    label('Task queue',qx+2,edge-31,small?20:23,textInk,600,'left');
    dot(qx+qw-16,edge-31,14,count?'#e2eef9':desk);
    label(''+count,qx+qw-16,edge-30,17,count?blue:gray,600);
    box(qx,edge,qw,depth,14,'#f0f2f2','#a7b8c1',1.6);
    ctx.save();box(qx+2,edge+2,qw-4,depth-4,12);ctx.clip();
    ctx.save();ctx.setLineDash([4,6]);
    for(let i=0;i<4;i++)box(qx+px,bottom-step*i-26,pw,52,9,null,'#c5d1d5',1.3);
    ctx.restore();
    const sink=queue.reduce((v,j)=>v+drop((t-j.send-.23)/.29,step),0);
    queue.forEach((j,i)=>{
      if(t<enter(i)||t>=j.send+.25)return;
      const active=j===head&&t>=land(i);
      const col=active?ink:gray;
      const from=edge-30,dist=bottom-step*i-from;
      const y=from+drop((t-enter(i))/(land(i)-enter(i)),dist)+sink;
      const leave=ramp(t,j.send,j.send+.24);
      group(qx+px+leave*(qw-px),y,1,()=>{
        box(0,-26,pw,52,9,active?(busy?'#fff1da':'#e6f2ff'):'#fffefb',active?col:'#c4cdd3',active?1.9:1.3);
        number(i+1,small?21:30,0,col);
        label(j.name,small?43:62,0,small?17:20,active?textInk:'#3b4b57',600,'left');
        if(active&&!small){
          if(busy){for(const a of [0,5])path([[pw-25+a,-5],[pw-25+a,5]],warm,2.5)}
          else path([[pw-26,-5],[pw-20,0],[pw-26,5]],ink,2)
        }
      })
    });
    ctx.restore();
    const flash=ramp(flight,.24,.4)*(1-ramp(flight,.43,.75));
    box(inlet[0],cy-39,cw,78,12,busy?'#fff3de':'#ebf4fe',ink,1.7+flash*2);
    group(cx,cy-13,.97,()=>{
      if(busy){
        for(const a of [-4,4])path([[a,-7],[a,7]],warm,4)
      }else{
        for(const j of [-1,1]){
          path([[-15,0],[-5,0],[4,8*j],[15,8*j]],ink,2);
          dot(15,8*j,3,ink)
        }
        dot(-15,0,3,ink)
      }
    });
    label('Scheduler',cx,cy+17,small?18:21,ink,600);
    if(busy)label('All VMs busy',cx,cy-65,small?17:19,warm,600);
    // A numbered token follows the task to its assigned virtual machine.
    if(sending){
      const first=flight<.4, a=first?front:outlet,b=first?inlet:xy(dest);
      const u=first?ramp(flight,0,.4):ramp(flight,.39,1);
      const x=mix(a[0],b[0],u),y=mix(a[1],b[1],u*u*(3-2*u));
      const c=first?blue:mint;
      fade((first?ramp(flight,.06,.16)*(1-ramp(flight,.3,.4)):ramp(flight,.4,.5))*(1-ramp(flight,.94,1)),()=>{
        dot(x,y,small?13:17,c);label('0'+(released+1),x,y,small?14:16,base,600)
      })
    }
  }
  function desktops(t){
    const began=ramp(t,1.35,2.10);
    const idle=available.filter(v=>v<=t).length-queue.filter(j=>t>=j.send+travel).length;
    const first=queue.find(j=>t<j.send+travel);
    const dest=first?.slot,sending=first&&t>=first.send;
    fade(.6+.4*began,()=>{
      label('Shared VM pool',small?rail+cardW/2:rail,30,small?21:23,textInk,600,small?'center':'left');
      if(!small)fade(ramp(t,2.95,3.3),()=>label(idle+' free',rail+cardW,30,18,idle?mint:gray,500,'right'))
    });
    for(let i=0;i<4;i++){
      const reveal=ramp(t,2.06+i*.25,2.49+i*.25);
      fade((1-reveal)*.65,()=>box(rail,cardY(i),cardW,cardH,10,'#fffefb',line));
      fade(reveal,()=>{
        const y=cardY(i),j=queue.find(r=>r.slot===i),n=queue.indexOf(j)+1;
        const landed=j.send+travel,newJob=t>=landed;
        const old=t<available[i],empty=!newJob&&!old;
        const highlight=i===dest&&sending||newJob&&t<landed+.54;
        const {x,y:py,w}=preview(i),h=w*9/16;
        const name=newJob?j.name:initial[i]?.[1],key=newJob?j.key:initial[i]?.[0];
        ctx.save();if(empty&&!highlight)ctx.setLineDash([6,5]);
        box(rail,y,cardW,cardH,10,empty?'#fffefb':desk,highlight?mint:empty?'#93a9ae':line,highlight?2.1:1.4);
        ctx.restore();
        if(empty){
          const a=rail+cardW/2,b=y+cardH/2;
          dot(a-31,b,14,'#e3f3eb');
          path([[a-37,b],[a-25,b]],mint,2);path([[a-31,b-6],[a-31,b+6]],mint,2);
          label('Free',a+17,b,20,mint,500);
          return
        }
        const fill=old?mix(i===0 ? .58 : .19,1,limit((t-2.5)/(available[i]-2.5))):.02+(t-landed)/25;
        fade(old?1-ramp(t,available[i]-.24,available[i]):ramp(t,landed-.04,landed+.22),()=>{
          picture(key,x-w/2,py-h/2,w,h,6,i===2&&newJob?1.13:1);
          if(small){
            bar(x-w/2+1,py+h/2-1,w-2,fill,mint,3);
            if(newJob)number(n,rail+24,y+cardH-15,blue);else dot(rail+16,y+cardH-15,4,mint);
            label(name,rail+(newJob?46:28),y+cardH-15,17,textInk,600,'left');
          }else{
            const a=rail+151;
            label(name,a,y+31,20,textInk,600,'left');
            bar(a,y+55,cardW-173,fill,mint,4);
            if(newJob)number(n,rail+cardW-36,y+31,blue);
        
          }
        })
      })
    }
  }
  // A single recorded T04 session. Cuts retain chronological order and the original mouse cues.
  const clips=[590,592,594,596,598,600,609,610,612,614,617,618,621,622,624,625,627,628,630,633];
  const hero={x:mid,y:H/2,w:small?484:738};
  const makeup=[669,673,675,677,680,683,698,710];
  function panel(key,x,y,w,h,zoom,accent){
    picture(key,x-w/2,y-h/2,w,h,7,zoom);
    box(x-w/2,y-h/2,w,h,7,null,accent,1.5)
  }
  // Keep the image of the last saved session in place as its two successors appear.
  const tw=small?148:220,th=small?136:219;
  function shot(i){
    return {x:small?112:mid+(i-6)*337,y:small?172+(i-5)*174:251}
  }
  function session(t){
    const enlarge=ramp(t,15.98,17.22),shrink=ramp(t,23.55,25.14);
    const a=preview(2),b=shot(5);
    const x=mix(mix(a.x,hero.x,enlarge),b.x,shrink),y=mix(mix(a.y,hero.y,enlarge),b.y,shrink);
    const full=mix(a.w,hero.w,enlarge),w=mix(full,tw,shrink),h=mix(full*9/16+(small?94*enlarge:0),th,shrink);
    const p=limit((t-17.28)/4.86),saved=ramp(t,22.03,22.39);
    const ix=Math.min(clips.length-1,Math.floor(p*clips.length));
    fade(ramp(t,15.94,16.08),()=>{
      panel('ue'+clips[ix],x,y,w,h,1.13-.13*enlarge+.24*shrink,shrink>.94?mint:'#c7cecf');
    });
    // Let the edit speak for itself. The save cue is the bridge into the next session.
    fade(saved*(1-ramp(t,23.46,23.77)),()=>group(x,y+h/2-36+7*(1-saved),1,()=>{
      box(-122,-22,244,44,22,base,'#c5dcd4',1.25);
      dot(-97,0,12,'#d6ede3');tick(-97,0,mint);
      label('Checkpoint saved',12,0,21,mint,600)
    }))
  }
  function shirt(x,y){
    group(x,y,small ? .74 : 1,()=>{
      const edge='#879da9';
      path([[-15,-35],[-42,-22],[-51,-1],[-31,8],[-26,0],[-26,36],[26,36],[26,0],[31,8],[51,-1],[42,-22],[15,-35]],edge,2.7,'#dfe7eb');
      ctx.beginPath();ctx.arc(0,-35,15,0,Math.PI);ctx.stroke();
    })
  }
  function handoff(t){
    const appear=ramp(t,24.94,25.40),pass=ramp(t,29.2,30.05);
    const p=limit((t-25.58)/3.62),q=limit((t-30.05)/4.66);
    const pos=[shot(5),shot(6),shot(7)];
    const edge=small?30:93,span=W-2*edge;
    fade(appear,()=>{
      label('One task, 8 sessions',edge,small?39:41,small?23:28,textInk,600,'left');
      label('3 h 07 min',W-edge,small?39:42,small?18:21,gray,500,'right');
      // The first five segments are already saved as the view pulls back.
      const gap=small?5:8,width=(span-7*gap)/8;
      for(let i=0;i<8;i++){
        const saved=i<6||(i===6&&p===1);
        const amount=i<6?1:i===6?p:q;
        bar(edge+(width+gap)*i,small?73:80,width,amount,saved?mint:blue,small?6:7)
      }
      for(let n=0;n<3;n++){
        const {x,y}=pos[n];
        const done=n===0||(n===1&&p===1),active=n===1&&!done||n===2&&pass===1;
        const col=done?mint:active?blue:gray;
        const left=x-tw/2,top=y-th/2;
        const title=['Hair','Makeup','Outfit'][n];
        if(n>0){
          const a=n===1?ramp(t,25.09,25.58):pass;
          const tint=a===1?(n===1&&done?mint:blue):'#acb9bc';
          group(small?x:x-168.5,small?y-87:y,small ? .60 : 1,()=>{
            if(small)ctx.rotate(Math.PI/2);
            path([[-18,0],[18,0]],tint,2.4);
            path([[11,-7],[18,0],[11,7]],tint,2.4);
            if(a>0&&a<1)dot(mix(-18,18,a),0,5,mint)
          });
          if(n===1){
            const ix=Math.min(makeup.length-1,Math.floor(p*makeup.length));
            panel('ue'+makeup[ix],x,y,tw,th,1.24,line)
          }else{
            const ready=ramp(t,29.91,30.38);
            fade(1-ready,()=>{
              ctx.save();ctx.setLineDash([7,6]);box(left,top,tw,th,7,'#f1f3f2','#b3c2c9');ctx.restore();
              shirt(x,y)
            });
            fade(ready,()=>{
              // These captures share a camera. Anchor both at the top so the
              // head stays still and the shorter phone crop keeps the hair.
              const outfit=ramp(t,31.18,31.38);
              if(outfit<1)picture('part-8a',left,top,tw,th,7,1,.5,0);
              fade(outfit,()=>picture('part-8',left,top,tw,th,7,1,.5,0))
            })
          }
        }
        if(active){
          box(left-5,top-5,tw+10,th+10,11,null,blue,2.75);
        }
        const tx=small?232:x,ty=small?y-20:117;
        label(''+(6+n)+'  ·  '+title,tx,ty,small?25:23,active?textInk:done?'#435561':gray,600,small?'left':'center');
        const sy=small?y+23:401;
        if(done){
          const dx=small?tx+11:x-36;
          dot(dx,sy,12,'#d6ede3');tick(dx,sy,mint);
          label('Saved',dx+21,sy,small?22:20,col,600,'left');
          box(left,top,tw,th,7,'#faf9f531',mint,1.35);
        }else if(active){
          const dx=small?tx+11:x-56;
          dot(dx,sy,10+Math.sin(t*5)*3,blue+'32');dot(dx,sy,5,blue);
          label('In progress',dx+19,sy,small?22:20,col,600,'left')
        }else{
          label('Up next',tx,sy,small?22:20,gray,500,small?'left':'center')
        }
      }
    })
  }
  // Illustrative scale, using footage captured at different times. Each tile is a separate source.
  const wall=[
    'grid-f','grid-b','batch-5','grid-timeline','grid-a',
    'grid-grade','batch-1','batch-2','batch-4','grid-portrait',
    'grid-c','ue','batch-3','grid-e','grid-d'
  ];
  function parallel(t){
    const spread=ramp(t,35.68,38.42);
    const w=mix(small?276:326,small?154:196,spread);
    const h=mix(small?167:219,small?100:118,spread);
    const dx=w+mix(19,small?11:13,spread),dy=h+mix(16,small?11:12,spread);
    const centre=small?337:mix(252,249,spread);
    const head=mix(small?32:36,14,spread);
    fade(ramp(t,33.02,33.55),()=>{
      const y=mix(small?42:85,small?33:28,spread);
      label('Parallel VMs',mid,y,small?23:25,textInk,600)
    });
    wall.forEach((src,i)=>{
      // These three larger previews keep their positions relative to one another as we pull back.
      const u=i%5-2,v=Math.floor(i/5)-1;
      const hero=v===0&&Math.abs(u)<2;
      const col=small?v:u,row=small?u:v;
      const offset=((i*7)%15)/15;
      const start=hero?33.13+.16*(u+1):37.38+Math.abs(u)*.36+offset*.38;
      const visible=ramp(t,start,start+.82);
      if(!visible)return;
      const scale=hero ? .95+.05*visible : .50+.50*visible;
      const x=mid+dx*col,y=centre+dy*row-(hero?0:Math.sign(row)*(1-scale)*h/2);
      const p=limit((t-start)/(43.85-start+offset*.3));
      const count=src==='ue'?clips.length:src.startsWith('batch')?13:7;
      const ix=Math.floor(p*(count-.001));
      const key=src==='ue'?'ue'+clips[ix]:src+'-'+ix;
      const [zoom,fx,fy]=({
        'batch-1':[1.17,.52,.38],'batch-2':[1.25,.48,.38],
        'batch-4':[1.16,.57,.48],'batch-5':[1.19,.43,.5],
        'ue':[1.19,.5,.48]
      })[src]||[1,.5,.5];
      fade(visible,()=>group(x,y,scale,()=>{
        const top=-h/2,left=-w/2;
        box(left,top,w,h,8,desk,'#bdccd1',1.25);
        picture(key,left+3,top+head,w-6,h-head-3,5,zoom,fx,fy);
        const center=top+head/2;
        dot(left+mix(17,10,spread),center,mix(4.5,3,spread),mint);
        if(hero)fade(1-ramp(spread,.08,.52),()=>{
          label(['Blender','Unreal Engine','DaVinci Resolve'][u+1],left+30,center,small?18:19,textInk,600,'left')
        });
        // Individual progress is schematic, like the scheduler example.
        fade(ramp(spread,.38,.89),()=>{
          const progress=.08+offset*.45+p*(.33+.11*Math.cos(i));
          bar(left+20,center-1.5,w-30,progress,'#338e78',3)
        })
      }))
    })
  }
  return {width:W,height:H,draw(t){
    ctx.fillStyle=base;ctx.fillRect(0,0,W,H);
    ctx.lineCap='round';ctx.lineJoin='round';ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    if(t<16.8)fade(1-ramp(t,16,16.8),()=>{
      fade(1-ramp(t,4.12,4.49),()=>pool(t));
      fade(ramp(t,4.34,4.75),()=>schedule(t));
      desktops(t)
    });
    if(t>=15.94&&t<33.25)fade(1-ramp(t,32.81,33.25),()=>{
      session(t);
      if(t>24.4)handoff(t);
    });
    if(t>=33)parallel(t)
  }}
}
if(typeof module!=='undefined')module.exports=poolScene;

const {chapters,end}={"title": "How agents work across virtual machines", "end": 44, "chapters": [[0, 3.65, "VM pool", "We create a shared VM pool using our existing physical machines."], [4.5, 10.6, "Task queue", "Our scheduler sends each task to a free VM."], [16, 21.45, "Checkpoint", "The agent saves its progress at a checkpoint."], [23.6, 28.6, "Sessions", "Each session picks up where the last one left off."], [33, 41.4, "Parallel VMs", "We can run training and execution sessions in parallel."]]};
const photos={},src={"batch-1-0": "vm/batch-1-0.jpg?v=5423ccbc41", "batch-1-1": "vm/batch-1-1.jpg?v=8c1b7675a1", "batch-1-10": "vm/batch-1-10.jpg?v=d904f13e3a", "batch-1-11": "vm/batch-1-11.jpg?v=7db8aacf66", "batch-1-12": "vm/batch-1-12.jpg?v=e22f2a4f5b", "batch-1-2": "vm/batch-1-2.jpg?v=43fd8461a0", "batch-1-3": "vm/batch-1-3.jpg?v=e9149dba16", "batch-1-4": "vm/batch-1-4.jpg?v=5f9efe1ad2", "batch-1-5": "vm/batch-1-5.jpg?v=0c8c099244", "batch-1-6": "vm/batch-1-6.jpg?v=4bf15a6aca", "batch-1-7": "vm/batch-1-7.jpg?v=09fd84438f", "batch-1-8": "vm/batch-1-8.jpg?v=004c1d6fe4", "batch-1-9": "vm/batch-1-9.jpg?v=644d72d2a1", "batch-2-0": "vm/batch-2-0.jpg?v=246af1ed26", "batch-2-1": "vm/batch-2-1.jpg?v=47736d5d46", "batch-2-10": "vm/batch-2-10.jpg?v=9febaf1393", "batch-2-11": "vm/batch-2-11.jpg?v=b098f3e00e", "batch-2-12": "vm/batch-2-12.jpg?v=9424d45122", "batch-2-2": "vm/batch-2-2.jpg?v=e8ab07ea21", "batch-2-3": "vm/batch-2-3.jpg?v=21437d726e", "batch-2-4": "vm/batch-2-4.jpg?v=60baeff9c0", "batch-2-5": "vm/batch-2-5.jpg?v=49e6bc0b85", "batch-2-6": "vm/batch-2-6.jpg?v=5ce8a6cc5f", "batch-2-7": "vm/batch-2-7.jpg?v=e59de84673", "batch-2-8": "vm/batch-2-8.jpg?v=530a96e44c", "batch-2-9": "vm/batch-2-9.jpg?v=207cd84bf2", "batch-3-0": "vm/batch-3-0.jpg?v=e41e749149", "batch-3-1": "vm/batch-3-1.jpg?v=e41e749149", "batch-3-10": "vm/batch-3-10.jpg?v=e831346b9c", "batch-3-11": "vm/batch-3-11.jpg?v=019cfa328d", "batch-3-12": "vm/batch-3-12.jpg?v=33835da3c5", "batch-3-2": "vm/batch-3-2.jpg?v=e41e749149", "batch-3-3": "vm/batch-3-3.jpg?v=4c93f9f861", "batch-3-4": "vm/batch-3-4.jpg?v=a630831d5a", "batch-3-5": "vm/batch-3-5.jpg?v=a630831d5a", "batch-3-6": "vm/batch-3-6.jpg?v=3009aad150", "batch-3-7": "vm/batch-3-7.jpg?v=83fc2af9d8", "batch-3-8": "vm/batch-3-8.jpg?v=407e6e8596", "batch-3-9": "vm/batch-3-9.jpg?v=9e5461d307", "batch-4-0": "vm/batch-4-0.jpg?v=1bdd1d20ad", "batch-4-1": "vm/batch-4-1.jpg?v=c160e5e69b", "batch-4-10": "vm/batch-4-10.jpg?v=115ab29247", "batch-4-11": "vm/batch-4-11.jpg?v=fadccffebb", "batch-4-12": "vm/batch-4-12.jpg?v=fc134c2aed", "batch-4-2": "vm/batch-4-2.jpg?v=c550d93b50", "batch-4-3": "vm/batch-4-3.jpg?v=fdce7464e3", "batch-4-4": "vm/batch-4-4.jpg?v=2f165ca853", "batch-4-5": "vm/batch-4-5.jpg?v=283f2c7170", "batch-4-6": "vm/batch-4-6.jpg?v=942e4228b5", "batch-4-7": "vm/batch-4-7.jpg?v=2bbad677fd", "batch-4-8": "vm/batch-4-8.jpg?v=aa14892d1a", "batch-4-9": "vm/batch-4-9.jpg?v=d192f59290", "batch-5-0": "vm/batch-5-0.jpg?v=7b7bb9dbb9", "batch-5-1": "vm/batch-5-1.jpg?v=5979a31916", "batch-5-10": "vm/batch-5-10.jpg?v=cc993d5bbf", "batch-5-11": "vm/batch-5-11.jpg?v=7271d328c2", "batch-5-12": "vm/batch-5-12.jpg?v=f2b791003b", "batch-5-2": "vm/batch-5-2.jpg?v=05b9bd99fd", "batch-5-3": "vm/batch-5-3.jpg?v=fafa07e024", "batch-5-4": "vm/batch-5-4.jpg?v=b8b8c626de", "batch-5-5": "vm/batch-5-5.jpg?v=f3b4147209", "batch-5-6": "vm/batch-5-6.jpg?v=9cc5f4d57b", "batch-5-7": "vm/batch-5-7.jpg?v=d375c134b7", "batch-5-8": "vm/batch-5-8.jpg?v=f46ff305ea", "batch-5-9": "vm/batch-5-9.jpg?v=fd76bdfeea", "edit": "vm/edit.jpg?v=7cbdb5af1e", "grade": "vm/grade.jpg?v=c167f67561", "grid-a-0": "vm/grid-a-0.jpg?v=31645173c1", "grid-a-1": "vm/grid-a-1.jpg?v=2ce2d25540", "grid-a-2": "vm/grid-a-2.jpg?v=6cd87d14ed", "grid-a-3": "vm/grid-a-3.jpg?v=36207f0202", "grid-a-4": "vm/grid-a-4.jpg?v=a6318356d9", "grid-a-5": "vm/grid-a-5.jpg?v=bf0e51d84c", "grid-a-6": "vm/grid-a-6.jpg?v=5c8258b8e7", "grid-b-0": "vm/grid-b-0.jpg?v=037b70aedd", "grid-b-1": "vm/grid-b-1.jpg?v=5476ef0c8f", "grid-b-2": "vm/grid-b-2.jpg?v=d8df938a0d", "grid-b-3": "vm/grid-b-3.jpg?v=94336ab568", "grid-b-4": "vm/grid-b-4.jpg?v=37220da2aa", "grid-b-5": "vm/grid-b-5.jpg?v=86f76dce97", "grid-b-6": "vm/grid-b-6.jpg?v=777c70de99", "grid-c-0": "vm/grid-c-0.jpg?v=a2bcdb9099", "grid-c-1": "vm/grid-c-1.jpg?v=e33b9d053d", "grid-c-2": "vm/grid-c-2.jpg?v=cf026b8e69", "grid-c-3": "vm/grid-c-3.jpg?v=1dfdba9794", "grid-c-4": "vm/grid-c-4.jpg?v=15a99d6cb1", "grid-c-5": "vm/grid-c-5.jpg?v=d652f5e07d", "grid-c-6": "vm/grid-c-6.jpg?v=4cc5421bda", "grid-d-0": "vm/grid-d-0.jpg?v=205795273c", "grid-d-1": "vm/grid-d-1.jpg?v=0267ba4c25", "grid-d-2": "vm/grid-d-2.jpg?v=ed071151e7", "grid-d-3": "vm/grid-d-3.jpg?v=c364c29b80", "grid-d-4": "vm/grid-d-4.jpg?v=bbc5dfa4fd", "grid-d-5": "vm/grid-d-5.jpg?v=f15ee5c68c", "grid-d-6": "vm/grid-d-6.jpg?v=4c1c856bba", "grid-e-0": "vm/grid-e-0.jpg?v=d09f4c22e1", "grid-e-1": "vm/grid-e-1.jpg?v=d72dab75f2", "grid-e-2": "vm/grid-e-2.jpg?v=84343090d8", "grid-e-3": "vm/grid-e-3.jpg?v=a583c08620", "grid-e-4": "vm/grid-e-4.jpg?v=a5024ed67e", "grid-e-5": "vm/grid-e-5.jpg?v=37544ff8cc", "grid-e-6": "vm/grid-e-6.jpg?v=af10c7a202", "grid-f-0": "vm/grid-f-0.jpg?v=16cc699309", "grid-f-1": "vm/grid-f-1.jpg?v=d3e0033afd", "grid-f-2": "vm/grid-f-2.jpg?v=178803bca1", "grid-f-3": "vm/grid-f-3.jpg?v=30a36b2908", "grid-f-4": "vm/grid-f-4.jpg?v=e15a5fa43b", "grid-f-5": "vm/grid-f-5.jpg?v=ebbe485859", "grid-f-6": "vm/grid-f-6.jpg?v=2c7dce7992", "grid-grade-0": "vm/grid-grade-0.jpg?v=e2f8d178a5", "grid-grade-1": "vm/grid-grade-1.jpg?v=1c8a23b072", "grid-grade-2": "vm/grid-grade-2.jpg?v=27b06238fe", "grid-grade-3": "vm/grid-grade-3.jpg?v=e6a9d3be73", "grid-grade-4": "vm/grid-grade-4.jpg?v=2a47ec066e", "grid-grade-5": "vm/grid-grade-5.jpg?v=19ade4c981", "grid-grade-6": "vm/grid-grade-6.jpg?v=8ec41918ec", "grid-portrait-0": "vm/grid-portrait-0.jpg?v=d77a881742", "grid-portrait-1": "vm/grid-portrait-1.jpg?v=76b1b618fe", "grid-portrait-2": "vm/grid-portrait-2.jpg?v=30a017409e", "grid-portrait-3": "vm/grid-portrait-3.jpg?v=82513f1a0d", "grid-portrait-4": "vm/grid-portrait-4.jpg?v=e8787cdd6f", "grid-portrait-5": "vm/grid-portrait-5.jpg?v=969d2707bd", "grid-portrait-6": "vm/grid-portrait-6.jpg?v=736c8bbe66", "grid-timeline-0": "vm/grid-timeline-0.jpg?v=86e3e39af0", "grid-timeline-1": "vm/grid-timeline-1.jpg?v=725a1fa29d", "grid-timeline-2": "vm/grid-timeline-2.jpg?v=e3e1451a20", "grid-timeline-3": "vm/grid-timeline-3.jpg?v=1b06a800ac", "grid-timeline-4": "vm/grid-timeline-4.jpg?v=376c6a8997", "grid-timeline-5": "vm/grid-timeline-5.jpg?v=789cc9867d", "grid-timeline-6": "vm/grid-timeline-6.jpg?v=ea929de125", "map": "vm/map.jpg?v=b47c83b788", "material": "vm/material.jpg?v=f13411b4a7", "part-8": "vm/part-8.jpg?v=b2d91d8c5c", "part-8a": "vm/part-8a.jpg?v=bcc1170db1", "practice1": "vm/practice1.jpg?v=617d6218d6", "practice2": "vm/practice2.jpg?v=656efc8e60", "ue590": "vm/ue590.jpg?v=8e92186ddf", "ue592": "vm/ue592.jpg?v=95df6321a2", "ue594": "vm/ue594.jpg?v=c125dd8007", "ue596": "vm/ue596.jpg?v=7aa05bd14b", "ue598": "vm/ue598.jpg?v=2cd355cc9a", "ue600": "vm/ue600.jpg?v=3ed1f4b4df", "ue609": "vm/ue609.jpg?v=55f1e2bc86", "ue610": "vm/ue610.jpg?v=23dddb73af", "ue612": "vm/ue612.jpg?v=95fdcf4f8a", "ue614": "vm/ue614.jpg?v=17df0a3ca9", "ue617": "vm/ue617.jpg?v=7dd57f2c2a", "ue618": "vm/ue618.jpg?v=f5cf435e08", "ue621": "vm/ue621.jpg?v=255ce159e5", "ue622": "vm/ue622.jpg?v=92dcdcad37", "ue624": "vm/ue624.jpg?v=7ae1f66205", "ue625": "vm/ue625.jpg?v=61d7c91831", "ue627": "vm/ue627.jpg?v=8992535c03", "ue628": "vm/ue628.jpg?v=9babce4caa", "ue630": "vm/ue630.jpg?v=698f515c65", "ue633": "vm/ue633.jpg?v=d6213efee2", "ue669": "vm/ue669.jpg?v=3044516f30", "ue673": "vm/ue673.jpg?v=1a9a1fcb87", "ue675": "vm/ue675.jpg?v=13331e717c", "ue677": "vm/ue677.jpg?v=e57f17b5d6", "ue680": "vm/ue680.jpg?v=bc24714d40", "ue683": "vm/ue683.jpg?v=ed574f611f", "ue698": "vm/ue698.jpg?v=0754995a1b", "ue710": "vm/ue710.jpg?v=454bbdabc9"};
const root=document.querySelector('[data-vms]'),cv=root.querySelector('canvas'),ctx=cv.getContext('2d');
const controls=root.querySelector('.stage-bar'),toggle=controls.querySelector('.motion-toggle');
const slider=controls.querySelector('input'),note=root.querySelector('.motion-caption');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let visible=false;
let t=reduced.matches?chapters[0][1]:0,live=!reduced.matches,stamp=0,token=0,i=-1,scene;
slider.max=end;
function paint(){
 if(!scene)return;
 const next=chapters.reduce((a,c,j)=>t>=c[0]?j:a,0);
 if(i!==next){
   i=next;
   note.textContent=chapters[i][3];
 }
 slider.value=t;
 slider.style.setProperty('--progress',100*t/end+'%');
 slider.setAttribute('aria-valuetext',chapters[i][2]+', '+Math.round(t)+' of '+end+' seconds');
 scene.draw(t)
}
function fit(){
 if(!cv.clientWidth)return;
 scene=poolScene(ctx,cv.clientHeight>cv.clientWidth,photos);
 const k=Math.max(1.5,Math.min(devicePixelRatio||1,3))*cv.clientWidth/scene.width;
 cv.width=Math.round(scene.width*k);cv.height=Math.round(scene.height*k);
 ctx.setTransform(cv.width/scene.width,0,0,cv.height/scene.height,0,0);paint()
}
function run(now){
 token=0;
 if(stamp)t+=Math.min(.12,(now-stamp)/1000);
 if(t>=end){
   if(reduced.matches){t=end;live=false;sync()}
   else t-=end;
 }
 stamp=now;paint();
 if(scene&&live&&visible&&!document.hidden)token=requestAnimationFrame(run)
}
function sync(){
 if(token)cancelAnimationFrame(token);stamp=0;token=0;
 const word=live?'Pause':t>=end?'Replay':'Play';
 note.setAttribute('aria-live',live?'off':'polite');
 toggle.dataset.mode=live?'pause':t>=end?'restart':'play';
 toggle.title=word+' parallel teaching';
 toggle.setAttribute('aria-label',toggle.title);
 if(scene&&live&&visible&&!document.hidden)token=requestAnimationFrame(run)
}
toggle.addEventListener('click',()=>{
 if(t>=end)t=0;
 live=!live;
 sync();paint()
});
cv.addEventListener('click',()=>toggle.click());
slider.addEventListener('input',()=>{
 live=false;
 t=slider.valueAsNumber;
 sync();paint()
});
document.addEventListener('visibilitychange',sync);
reduced.addEventListener('change',()=>{if(reduced.matches){live=false;sync()}});
function onVisibility(inView){visible=inView;sync()}
const prepare=new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting)return;
 prepare.disconnect();
 Promise.all(Object.entries(src).map(async ([key,url])=>{
 const im=new Image(); im.src=url; await im.decode(); photos[key]=im;
})).then(()=>{cv.hidden=false;
  controls.hidden=false;
  const fallback=root.querySelector('img');
  if(fallback)fallback.hidden=true;
  fit();new ResizeObserver(fit).observe(cv);sync();
  if(typeof figures!=='undefined')figures.observe(cv,onVisibility);
  else new IntersectionObserver(([entry])=>onVisibility(entry.isIntersecting)).observe(cv)
}).catch(()=>{
 note.classList.remove('visually-hidden');note.textContent='Could not load the run captures. Reload the page to try again.';
});
},{rootMargin:'700px 0px'});
prepare.observe(root);
})();
