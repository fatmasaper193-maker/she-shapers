# هي Shapes · Digital-safety awareness videos (3 × 10 s)

These are the production specs for the three videos that the Cyberbullying, AI fake photos and Account hacking pages need.

Each page already has a media slot. Upload a finished file to the path below and the page will switch to the real player on its own: it adds the content-warning gate, the skip link and the AR/EN subtitles. No code changes are needed.

## Assets needed (per video)

| Topic | Video file | Poster (first/last frame, 1280×720 JPG) | Subtitles (ready) |
|---|---|---|---|
| Cyberbullying | `assets/video/cyberbullying-story.mp4` | `assets/video/cyberbullying-story-poster.jpg` | `cyberbullying-story-ar.vtt` / `-en.vtt` |
| AI fake photos | `assets/video/ai-fake-photos-story.mp4` | `assets/video/ai-fake-photos-story-poster.jpg` | `ai-fake-photos-story-ar.vtt` / `-en.vtt` |
| Account hacking | `assets/video/account-hacking-story.mp4` | `assets/video/account-hacking-story-poster.jpg` | `account-hacking-story-ar.vtt` / `-en.vtt` |

**Technical spec (same as the Blackmail video):**
- MP4, H.264 + AAC, 1280×720 (or 1920×1080), 24 fps.
- Exactly 10.0 s, under 5 MB, encoded with `-movflags +faststart`.
- Subtitles are delivered as the VTT files above, so do **not** burn them into the video. If you prefer burned-in Arabic subtitles, tell us and we'll turn the VTT track off.

**Common creative rules:**
- 2D editorial animation in the هي palette: Plum #4B1D72, Violet #7B3FA8, Coral #FF6B8B, Saffron #FFB703, Teal #2EC4B6, Cream #FFF4E6.
- The lead is **Noor**, the approved curly-haired character: red-brown curls, a patterned headband, gold hoops, freckles and a lilac top. Reference: `assets/chars/c01.webp` and the approved character sheet. Keep her appearance identical across all three videos.
- Voice: a warm Egyptian female voice-over, VO starting at 0.5 s and ending by 9.8 s.
- Audio: soft background music at about −24 LUFS under the VO, plus subtle sound effects.
- End on a hopeful beat. No explicit or graphic imagery.

---

## A. Cyberbullying · التنمر الإلكتروني
**VO:** الكلام الجارح على الإنترنت مش مجرد كلام.. من حقك تحمي نفسك، وتطلبي الدعم. إنتِ مش لوحدك.

| Time | Shot | Camera | SFX |
|---|---|---|---|
| 0–3 s | Noor sits relaxed on her bed, scrolling and smiling. Warm cream light. | Slow push-in | Soft room tone |
| 3–7 s | Notifications stack up and blurred hurtful comments float around the phone. Her smile fades and her shoulders drop. The palette cools toward plum. | Tight on face, slight handheld | Notification pings that speed up, then a muffled hit |
| 7–10 s | A friend's hand on her shoulder. Noor taps "Report", breathes, and looks up with a small smile. Warm light returns and a teal shield pops in. | Pull-back to a two-shot | Pings stop, soft chime |

## B. AI fake photos · الصور المفبركة بالذكاء الاصطناعي
**VO:** مش كل صورة بتشوفيها حقيقية.. ولو حد استخدم صورتك بشكل مزيف، ده مش ذنبك. من حقك تطلبي المساعدة.

| Time | Shot | Camera | SFX |
|---|---|---|---|
| 0–3 s | Noor scrolls a feed and freezes on a post that uses her face. | Over-the-shoulder onto the phone | Scroll ticks |
| 3–7 s | Zoom into the post: glitch/pixel artefacts show it is manipulated. The image itself stays **blurred and never explicit**. Surprise turns to worry. | Fast zoom, then a slow push on her eyes | Digital glitch, heartbeat |
| 7–10 s | She taps "Report"/"Fake". A violet magnifier and check icon resolve, and she exhales with relief. | Gentle pull-back | Glitch resolves into a chime |

## C. Account hacking · اختراق الحسابات
**VO:** لو حسابك اتعرض للاختراق، ماتتوتريش.. فيه خطوات تقدري تاخديها عشان تأمّني حسابك وتستعيدي السيطرة.

| Time | Shot | Camera | SFX |
|---|---|---|---|
| 0–3 s | A "New login from unknown device" alert lights up Noor's phone. She frowns. | Push-in on the alert | Alert buzz |
| 3–6 s | She tries to log in: "Incorrect password", then the account is locked. Close-up of worry. | Quick cuts | Error beeps |
| 6–10 s | A transition into a saffron shield: password reset, 2-step code and the lock clicks shut. Noor smiles, back in control. | Whip-pan into a confident medium shot | Lock click, uplifting swell |

---

## What I could not do here
This environment has no AI video generation, no text-to-speech and no music library. None of the three videos are produced yet, so the pages show a clearly labelled "in production" slot instead of a fake video.

You need a 2D animator or a video-generation tool, an Egyptian female VO artist (or a licensed Arabic TTS), and licensed music and SFX.
