"""Optional: download runtime and AI assets before class. Internet required once."""
from pathlib import Path
from urllib.request import urlopen, Request
import shutil, json
ROOT=Path(__file__).resolve().parent/'assets'; ROOT.mkdir(exist_ok=True)
CDN='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/'
BASE='https://storage.googleapis.com/mediapipe-models/'
files={'vision_bundle.mjs':CDN+'vision_bundle.mjs'}
for name in ('vision_wasm_internal.js','vision_wasm_internal.wasm','vision_wasm_nosimd_internal.js','vision_wasm_nosimd_internal.wasm'):
    files['wasm/'+name]=CDN+'wasm/'+name
for name,path in {'pose_landmarker_lite.task':'pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task','face_landmarker.task':'face_landmarker/face_landmarker/float16/1/face_landmarker.task','gesture_recognizer.task':'gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task'}.items(): files[name]=BASE+path
marker=ROOT/'ready.json'; marker.unlink(missing_ok=True)
try:
    for name,url in files.items():
        out=ROOT/name;out.parent.mkdir(parents=True,exist_ok=True);temp=out.with_suffix(out.suffix+'.part')
        print('Downloading',name,flush=True)
        with urlopen(Request(url,headers={'User-Agent':'ActionLens-educational/1.0'}),timeout=90) as response,temp.open('wb') as f: shutil.copyfileobj(response,f)
        if not temp.stat().st_size: raise RuntimeError('Empty download: '+name)
        temp.replace(out)
    marker.write_text(json.dumps({'version':'0.10.21','files':list(files)}))
    print('Offline assets ready. Start application and test live mode while disconnected.')
except Exception as e:
    print('Download failed:',e,'\nRetry with internet. Online mode still works without ready.json.')
    raise SystemExit(1)
