# Classroom presentation — ActionLens AI

## Before the class
Extract project, install Python, use Chrome/Edge, check webcam, run START_WINDOWS.bat and test each action. Optionally prepare offline assets and repeat test with Wi-Fi disabled. Fill in TESTING.md from real observations. Bring your laptop/charger, connect projector, use Full screen or F11, and set a clear background. Place yourself about 1–2 m away so shoulders and hands are visible. Ask permission before inviting another person. Do not record the audience. Use the accompanying PowerPoint, then switch to the app with Alt+Tab.

## 7–9 minute presentation plan

**0:00–0:45 — Introduction (slide 1)**
“Good morning everyone. My project is ActionLens AI, a real-time human action and facial expression detection system. It uses an ordinary webcam to identify body movements, hand gestures and visible facial cues. The goal is to demonstrate how computer vision can make human-computer interaction more natural without needing special sensors.”

**0:45–1:30 — Problem and objective (slide 2)**
“Traditional computers depend on keyboards, mice and touchscreens. A camera can provide an additional interface. My objective was to combine body pose tracking, hand gesture recognition and facial movement analysis in one application. It also provides a session history so the output is visible and can be reviewed.”

**1:30–2:30 — How it works (slides 3–4)**
“The webcam supplies individual frames. MediaPipe uses pre-trained machine learning models to locate body joints, hands and facial landmarks. The body classifier compares wrists with shoulders. If a wrist is above the corresponding shoulder by a margin, it is classified as raised. The gesture model classifies hand shapes, and facial blendshapes represent movements like smiling, jaw opening and eyebrow movement. A stabilization step requires a label to remain consistent for about 450 milliseconds. The dashboard shows the result and records stable changes.”
Point out that the app integrates existing pre-trained models; your project contribution is the custom rules, dashboard, stabilization, session reporting and integration. You did not train a new neural network.

**2:30–5:30 — Live demo (slide 5, then switch to application)**
1. Start camera; allow browser permission if asked. Say “This is live inference, and the landmarks correspond to my current movements.”
2. Stand with arms down; it may say both hands lowered or standing with hands lowered. Raise right hand, lower it, raise left, lower, then both. Hold each for one second. Point out the arm-raise counter and timeline. Left/right refers to your body, not the mirrored image.
3. Stretch arms sideways for T-pose. For the full-body posture test, step back; try standing and sitting if knees and ankles remain visible.
4. Show open palm, thumbs up and peace sign, one at a time. Keep hands clear and not too far away.
5. Smile, relax your face, then open mouth and raise eyebrows; try a frown if you want. Show cue-strength bars. Say “The smile-like label describes a visible facial pattern. The software does not know how I actually feel.”
6. Toggle Body skeleton and Face points off/on. Show that the underlying labels still work. Switch to Low CPU if the computer struggles.
7. Click Stop; explain webcam is released. Export CSV; open in Excel or a text editor to show timestamp, type, label, and source. Do not include identifiable volunteer information. If live inference fails, disclose it and show the explicitly simulated Practice mode instead.

**5:30–6:30 — Testing and limitations (slide 6)**
“Rule-level tests use synthetic landmark and score inputs. I tested the decision functions for raised/lowered arms, T-pose, expressions, gesture score thresholds and stabilization. Real-world accuracy requires a separate test with volunteers under different lighting, camera angles and distances. I am not claiming a percentage until I collect those results.” If you ran the acceptance test, report the actual correct/total counts and conditions. Do not invent a result.

**6:30–7:30 — Applications and conclusion (slides 7–8)**
“The system can be adapted for voluntary gesture-controlled interfaces, interactive games, exercise demonstrations and accessibility prototypes. Limitations include occlusion, lighting, multiple people, camera angles and ambiguity of facial expressions. In future work, I would evaluate the system with consent, add a custom gesture training pipeline, optimize speed and develop more robust motion-sequence recognition. ActionLens demonstrates practical AI-powered human-computer interaction with a webcam.”

## Viva questions and suggested answers
**What is computer vision?** A field of AI that extracts information from images and video.
**Which language and tools?** JavaScript/HTML/CSS for the application and MediaPipe Tasks Vision for model inference; Python standard-library HTTP server to launch locally.
**What are landmarks?** Keypoints representing body joints, hand joints and facial locations.
**How is a raised hand recognized?** Compare wrist and shoulder vertical image coordinates, using a margin proportional to shoulder width. Image y increases downward.
**What is a blendshape?** A coefficient indicating a particular facial movement, for example mouth-corner lift or jaw opening.
**Is it emotion recognition?** Only visible expression estimation; internal emotion cannot be established by camera alone.
**Is deep learning used?** Yes, upstream pre-trained models perform landmark and gesture inference. The application uses rule-based action and expression labeling on top of the models.
**Did you train the model?** No. The contribution is integrating models and writing action rules, smoothing, overlays and reporting. Training a custom model is future scope.
**Why stabilize the results?** A label must persist for about 450 ms, reducing flicker from single-frame predictions.
**Why no accuracy number?** Unit tests verify deterministic rules; a labeled live dataset and defined test protocol are needed to measure accuracy.
**Where does video go?** Camera frames stay in the browser for inference; online startup fetches model/runtime assets. Only explicit CSV text export is provided.
**Can it work without internet?** After successfully preparing and testing local runtime/model assets, yes; practice mode requires no external assets.
**Can it detect several people?** This version is designed for one consenting subject. Multiple people could cause inconsistent association.
**What if the camera cannot see wrists?** It reports partial body view instead of confidently guessing.
**What is the difference between analysis rate and accuracy?** Analysis rate is frames processed per second; accuracy requires ground-truth labels and comparisons.
