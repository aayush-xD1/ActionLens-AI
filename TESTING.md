# Test record — ActionLens AI

## Implemented checks
Run `node test_logic.mjs` if Node.js is installed. 19 synthetic test cases were run successfully during development. The checks use made-up landmarks or model-score inputs; they do not measure actual model accuracy. `node --check app.mjs` and Python compilation checks also passed.

## Live acceptance test (complete on your laptop)
Date: ______  Browser: ______  Laptop: ______  Lighting: ______  Distance: ______

| Test | Expected result | Observed result | Pass/fail |
|---|---|---|---|
| Start with permissions | Live source, visible webcam | | |
| Lower both hands | Hands lowered / standing | | |
| Raise left hand | Left hand raised | | |
| Raise right hand | Right hand raised | | |
| Raise both hands | Both hands raised | | |
| Stretch arms sideways | T-pose | | |
| Cross arms | Arms crossed (approximate) | | |
| Stand with legs visible | Standing · hands lowered | | |
| Sit with knees visible | Bent-knee / seated pose (approximate) | | |
| Show thumbs up | Thumbs up | | |
| Show peace sign | Victory / peace | | |
| Open palm | Open palm | | |
| Smile | Happy-like / smiling | | |
| Frown | Sad-like / frowning or Frowning | | |
| Open mouth + raise eyebrows | Surprised-like | | |
| Step out of view | No body/face after stabilization | | |
| Stop | Camera released | | |
| Export CSV | Text records with LIVE source | | |
| Practice mode | SIMULATED labels and CSV source | | |
| Disconnect internet after offline setup | Live models load, if prepared successfully | | |

To evaluate a detector, define the expected observable action beforehand, repeat each action five times, record whether it was correctly labeled within two seconds, and calculate correct trials / total trials × 100. Record missed and wrong labels as failures, and report each category separately. Do not interpret facial expression agreement as accuracy of detecting internal emotions. Use a consenting volunteer, include only necessary anonymous results, and report conditions. Blank cells are not measured results.

Development-environment limitation: local Python server starts successfully, but Chromium navigation was blocked by the environment administrator. External model downloads were also blocked by network/DNS restrictions. Full browser, CSV and camera/model integration have not been executed here. Run the live acceptance checklist on your own device.
