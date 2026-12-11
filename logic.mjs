// Pure classification helpers; separate from the webcam UI for reproducible unit tests.
export const clamp = n => Math.max(0,Math.min(1,Number.isFinite(n)?n:0));
export const avg=(...n)=>n.reduce((a,b)=>a+b,0)/n.length;
export const visible=p=>!!p && Number.isFinite(p.x)&&Number.isFinite(p.y)&&(p.visibility??1)>=.55;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export function angle(a,b,c){const u=[a.x-b.x,a.y-b.y],v=[c.x-b.x,c.y-b.y];const d=Math.hypot(...u)*Math.hypot(...v);return d?Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/d)))*180/Math.PI:0;}
export function poseAction(p,aspect=1){
 if(!p?.length)return {label:'No body detected',detail:'Move into the camera view',raised:false};
 const q=p.map(v=>({...v,x:v.x*aspect}));const ls=q[11],rs=q[12],lw=q[15],rw=q[16];
 if(![ls,rs,lw,rw].every(visible))return {label:'Partial body view',detail:'Show both shoulders and wrists',raised:false};
 const s=Math.max(.06,dist(ls,rs)),m=s*.24;
 const l=lw.y<ls.y-m,r=rw.y<rs.y-m,ld=lw.y>ls.y+m,rd=rw.y>rs.y+m;
 if(l&&r)return {label:'Both hands raised',detail:'Both wrists above shoulder line',raised:true};
 if(l)return {label:'Left hand raised',detail:'Left wrist above left shoulder',raised:true};
 if(r)return {label:'Right hand raised',detail:'Right wrist above right shoulder',raised:true};
 if(Math.abs(lw.y-ls.y)<m&&Math.abs(rw.y-rs.y)<m&&Math.abs(lw.x-rw.x)>s*1.9&&visible(q[13])&&visible(q[14])&&angle(ls,q[13],lw)>145&&angle(rs,q[14],rw)>145)return {label:'Arms stretched (T-pose)',detail:'Arms extended sideways',raised:false};
 if(ld&&rd&&dist(lw,rs)<s*.65&&dist(rw,ls)<s*.65)return {label:'Arms crossed',detail:'Wrists close to opposite shoulders',raised:false};
 const legs=[23,24,25,26,27,28].every(i=>visible(q[i]));
 if(ld&&rd&&legs){const a=avg(angle(q[23],q[25],q[27]),angle(q[24],q[26],q[28]));const hip=avg(q[23].y,q[24].y),knee=avg(q[25].y,q[26].y);if(a<125&&Math.abs(hip-knee)<s*.8)return {label:'Bent-knee / seated pose',detail:'Knees bent; sitting or crouching is possible',raised:false};if(a>155&&knee>hip+s*.35)return {label:'Standing · hands lowered',detail:'Legs extended and wrists below shoulders',raised:false};}
 if(ld&&rd)return {label:'Both hands lowered',detail:'Both wrists below shoulders',raised:false};
 return {label:'Other arm position',detail:'Wrists near shoulder level',raised:false};
}
export const CUES=['Smile','Frown','Jaw open','Brow raise','Brow lower','Eyes closed'];
export function facialExpression(categories){
 if(!categories?.length)return {label:'No face detected',detail:'Face the camera',cues:CUES.map(()=>0)};
 const map=Object.fromEntries(categories.map(c=>[c.categoryName,clamp(c.score)]));const g=k=>map[k]??0;
 const smile=avg(g('mouthSmileLeft'),g('mouthSmileRight')),frown=avg(g('mouthFrownLeft'),g('mouthFrownRight')),jaw=g('jawOpen'),brow=avg(g('browInnerUp'),g('browOuterUpLeft'),g('browOuterUpRight')),down=avg(g('browDownLeft'),g('browDownRight')),blink=avg(g('eyeBlinkLeft'),g('eyeBlinkRight'));
 const cues=[smile,frown,jaw,brow,down,blink];let label='Neutral-like expression',detail='No strong facial cue above threshold';
 if(smile>.42){label='Happy-like / smiling';detail='Raised mouth corners';}
 else if(jaw>.40&&brow>.28){label='Surprised-like expression';detail='Open jaw and raised eyebrows';}
 else if(frown>.32&&g('browInnerUp')>.22){label='Sad-like / frowning';detail='Lowered mouth corners and inner brow lift';}
 else if(down>.42){label='Angry-like / brow furrow';detail='Lowered eyebrows; may also indicate concentration';}
 else if(jaw>.45){label='Mouth open';detail='Could be speaking or yawning';}
 else if(blink>.60){label='Eyes closed';detail='Both eye-closure cues elevated';}
 else if(brow>.45){label='Eyebrows raised';detail='Brow elevation detected';}
 else if(frown>.37){label='Frowning';detail='Lowered mouth corners';}
 return {label,detail,cues};
}
export const GESTURES={Closed_Fist:'Closed fist',Open_Palm:'Open palm',Pointing_Up:'Pointing up',Thumb_Down:'Thumbs down',Thumb_Up:'Thumbs up',Victory:'Victory / peace',ILoveYou:'I love you sign'};
export function handGesture(result){const hands=result?.gestures??[];if(!hands.length)return {label:'No hand detected',detail:'Show a hand to the camera'};const hits=hands.map(h=>h[0]).filter(h=>h&&GESTURES[h.categoryName]&&h.score>=.55).sort((a,b)=>b.score-a.score);if(!hits.length)return {label:'Unrecognized gesture',detail:'Hand visible; no supported gesture above threshold'};return {label:[...new Set(hits.map(h=>GESTURES[h.categoryName]))].join(' + '),detail:hits.map(h=>`${GESTURES[h.categoryName]}: ${Math.round(h.score*100)}% model score`).join(' · ')};}
export class Stable {constructor(ms=450){this.ms=ms;this.reset();}reset(){this.value=null;this.pending=null;this.since=0;}update(value,t){if(value!==this.pending){this.pending=value;this.since=t;}if(value!==this.value&&t-this.since>=this.ms){this.value=value;return true;}return false;}}
