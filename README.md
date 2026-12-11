# ActionLens AI — Human Activity Studio v1.0

A single-person, webcam-based computer vision project for a classroom demonstration. The actual interface runs in Chrome or Edge, using a local-only Python web server. The first live session downloads pre-trained models from Google and the MediaPipe runtime from jsDelivr unless optional offline assets are prepared. Camera frames are processed locally, not sent to those download hosts. No account, API key, microphone, or paid service is required.

## Quick start (Windows)
1. Extract the entire ZIP to a folder such as Documents\ActionLens. Do not run it directly inside the ZIP.
2. Install Python 3 from https://www.python.org/downloads/ if needed. Select **Add Python to PATH** during setup. Python 3.10+ recommended. Verify in Command Prompt with `python --version` or `py --version`.
3. Double-click `START_WINDOWS.bat`. A browser opens at a local address. If the default browser is not Chrome/Edge, copy the address printed in the terminal into Chrome/Edge. Keep the black terminal window open.
4. Click **Practice mode** to verify the UI immediately without internet or a camera. Select scenarios; each is clearly simulated. Stop before starting live mode.
5. Connect to the internet. Click **Start camera**, wait for the three models to load, then select **Allow** when prompted. Hold each action for around a second. Select **Stop** when finished.
6. Click **Export CSV** before starting a new session. A new session clears the previous history.
7. To close, stop camera, close the browser tab and press Ctrl+C in the terminal.

Mac/Linux: open Terminal in the extracted directory, run `python3 launch.py`, then follow steps 4–7. No pip packages required.

### Prepare offline for class (optional but recommended)
On the SAME laptop, with internet, double-click `PREPARE_OFFLINE_WINDOWS.bat` (or run `python3 prepare_offline.py`). It downloads the pinned SDK, WASM binaries and three model bundles into `assets/`. Once it reports success, disconnect from internet and test a complete live session. Keep the assets folder beside the app. If the download fails, online mode remains available; retry on a reliable network. The ZIP does not contain these third-party model binaries. Do not assume offline readiness until the real test passes.

## Detection inventory
- Body: left/right/both hands raised, hands lowered, T-pose, arms crossed, standing with hands lowered, bent-knee/seated-like pose, other/partial/no body. Left/right are anatomical, not screen sides. Body actions are mutually exclusive priority rules, with raised arms prioritized. Lowered hands may be shown as standing when legs are visible. Sitting is approximate; side views and chair occlusion can interfere.
- Hand: open palm, closed fist, pointing up, thumbs up, thumbs down, victory/peace, I-love-you sign; two hands supported. Unrecognized gestures are explicitly marked.
- Face: smiling/happy-like, frowning/sad-like, surprised-like, brow furrow/angry-like, neutral-like, mouth open, eyes closed, raised eyebrows. These are visible facial movement categories, not a person's real emotional or mental state. Labels are heuristics, not validated emotion probabilities. A person may smile without happiness or furrow brows because of concentration. Cue bars are blendshape-derived strengths, not accuracy scores.
- Dashboard: optional pose/face/hand landmark overlays, mirrored view, selectable speed, live analysis rate, elapsed time, stable-label timeline, arm-raise episode counter, manual demonstration checklist, CSV export, full screen and practice mode. An episode begins when transitioning from a known non-raised pose to a raised pose (or the first detected raised pose). Switching raised arms without lowering them is one episode; losing the body does not by itself reset the raised state.

## Architecture
`Camera -> getUserMedia -> video frames -> MediaPipe pose/face/gesture models -> geometry + cue thresholds -> 450 ms label stabilizer -> dashboard + in-memory event log -> optional CSV.`

Three pre-trained MediaPipe Tasks Vision models run sequentially on selected video frames. GPU initialization is tried first with CPU fallback. Pose uses 33 landmarks; face uses up to 478 landmarks and 52 blendshape categories; gesture model uses 21 landmarks per hand and canned gesture scores. The app computes shoulder-relative wrist height, arm extension and knee angle. It uses facial blendshape coefficients to label visible expression patterns. It records stable label changes, not every frame, after 450 ms of consistent observations. It samples frames at a configurable interval, so brief actions can be missed. The counter tracks episodes, not individual hands. No training is performed by this project.

Files: `index.html` (interface), `style.css` (dashboard layout), `app.mjs` (camera/model integration, rendering, session state, CSV), `logic.mjs` (rule functions), `launch.py` (local server), `prepare_offline.py` (optional download), `test_logic.mjs` (synthetic unit tests), `CLASS_GUIDE.md` (presentation script), `TESTING.md` (acceptance test sheet).

## Troubleshooting
- Browser says camera unavailable: use the printed localhost URL, not file://; use Chrome or Edge and allow camera permissions in the address bar; check Windows Settings > Privacy & security > Camera, close Teams/Zoom and retry.
- Model loading fails: internet/host access is needed; try the offline preparation script while online, or another network. A failed local setup can be removed by deleting assets/ready.json, which restores CDN loading.
- Low frame rate: choose Low CPU in Speed; close other tabs and reduce background applications. The display reports analyzed frames per second, not camera capture FPS.
- Wrong action: face camera, stand alone, light your face, show shoulders/wrists; hold still for one second. Left/right means the participant's own side. For sitting/standing, step back and show knees and ankles. Do not force extreme movements.
- No expression change: use a clear visible cue and good light. A subtle expression may remain neutral-like. Do not present the label as an emotion diagnosis.
- If live mode fails in class: use clearly labeled Practice mode, explain the failure and show interface/CSV. Do not say the simulation is actual detection.

## Privacy and limitations
Use only with informed volunteers; do not run covert monitoring, use for grades/discipline/hiring or medical decisions. The app is intended for one person; two independent model pipelines can pick different people in a crowded scene. No identity recognition or recording; event labels remain in memory until reset, new session or page close. CSV is user-initiated and may contain personal behavioral observations; get permission before sharing. Browser and model-download hosts may process ordinary request metadata. This is an educational prototype, not a validated production or safety-critical system. No real-world accuracy number is claimed.

## References
- Google AI Edge, MediaPipe Pose Landmarker: https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker/web_js
- Google AI Edge, MediaPipe Face Landmarker: https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker/web_js
- Google AI Edge, MediaPipe Gesture Recognizer: https://ai.google.dev/edge/mediapipe/solutions/vision/gesture_recognizer/web_js
- MediaPipe SDK source: https://github.com/google-ai-edge/mediapipe (upstream code and model assets subject to their respective licenses). The pinned runtime/model files are downloaded from upstream, not redistributed in this ZIP.

`PRACTICE_PREVIEW.html` is a standalone, clearly simulated preview that can be opened directly in a modern browser without Python. The live camera button is disabled in that preview; use the full app via the launcher. It is not evidence of live model performance.
