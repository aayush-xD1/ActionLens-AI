import assert from 'node:assert/strict';
import {poseAction,facialExpression,handGesture,Stable} from './logic.mjs';
let count=0;function test(name,fn){fn();count++;console.log('PASS',name);}
function pose(l,r){const p=Array.from({length:33},()=>({x:0,y:0,visibility:0}));const set=(i,x,y)=>p[i]={x,y,visibility:1};set(11,.35,.35);set(12,.65,.35);set(15,...l);set(16,...r);return p;}
const cat=(name,score)=>({categoryName:name,score});
test('no body',()=>assert.equal(poseAction([]).label,'No body detected'));
test('partial view',()=>assert.equal(poseAction(Array.from({length:33},()=>({visibility:0}))).label,'Partial body view'));
test('left raised',()=>assert.equal(poseAction(pose([.35,.1],[.65,.65])).label,'Left hand raised'));
test('right raised',()=>assert.equal(poseAction(pose([.35,.65],[.65,.1])).label,'Right hand raised'));
test('both raised',()=>assert.equal(poseAction(pose([.35,.1],[.65,.1])).label,'Both hands raised'));
test('both lowered',()=>assert.equal(poseAction(pose([.35,.65],[.65,.65])).label,'Both hands lowered'));
test('T pose',()=>{const p=pose([.05,.35],[.95,.35]);p[13]={x:.2,y:.35,visibility:1};p[14]={x:.8,y:.35,visibility:1};assert.equal(poseAction(p).label,'Arms stretched (T-pose)');});
test('crossed arms',()=>assert.equal(poseAction(pose([.62,.45],[.38,.45])).label,'Arms crossed'));
test('standing',()=>{const p=pose([.3,.65],[.7,.65]);for(const [i,x,y] of [[23,.4,.55],[24,.6,.55],[25,.4,.72],[26,.6,.72],[27,.4,.92],[28,.6,.92]])p[i]={x,y,visibility:1};assert.equal(poseAction(p).label,'Standing · hands lowered');});
test('no face',()=>assert.equal(facialExpression([]).label,'No face detected'));
test('smile',()=>assert.equal(facialExpression([cat('mouthSmileLeft',.8),cat('mouthSmileRight',.8)]).label,'Happy-like / smiling'));
test('sad-like',()=>assert.equal(facialExpression([cat('mouthFrownLeft',.8),cat('mouthFrownRight',.8),cat('browInnerUp',.5)]).label,'Sad-like / frowning'));
test('surprised',()=>assert.equal(facialExpression([cat('jawOpen',.8),cat('browInnerUp',.9),cat('browOuterUpLeft',.7),cat('browOuterUpRight',.7)]).label,'Surprised-like expression'));
test('furrow',()=>assert.equal(facialExpression([cat('browDownLeft',.8),cat('browDownRight',.8)]).label,'Angry-like / brow furrow'));
test('neutral',()=>assert.equal(facialExpression([cat('jawOpen',.1)]).label,'Neutral-like expression'));
test('eyes closed',()=>assert.equal(facialExpression([cat('eyeBlinkLeft',.8),cat('eyeBlinkRight',.8)]).label,'Eyes closed'));
test('gesture threshold',()=>{assert.equal(handGesture({gestures:[[cat('Thumb_Up',.4)]]}).label,'Unrecognized gesture');assert.equal(handGesture({gestures:[[cat('Thumb_Up',.9)]]}).label,'Thumbs up');});
test('two hands',()=>assert.equal(handGesture({gestures:[[cat('Thumb_Up',.9)],[cat('Victory',.8)]]}).label,'Thumbs up + Victory / peace'));
test('stable label',()=>{const s=new Stable(450);assert.equal(s.update('a',0),false);assert.equal(s.update('a',449),false);assert.equal(s.update('a',450),true);assert.equal(s.update('a',900),false);assert.equal(s.update('b',1000),false);assert.equal(s.update('a',1100),false);});
console.log(`${count} tests passed. Synthetic inputs only; not a real-world accuracy evaluation.`);
