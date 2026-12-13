# Temporary scratch score: soft pad, notification ding, tension drone, heartbeat, warm resolve.
import numpy as np, wave
SR = 44100; DUR = 75
t = np.arange(int(SR * DUR)) / SR
out = np.zeros_like(t)
def env(a, b, fade=1.5):
    e = np.clip((t - a) / fade, 0, 1) * np.clip((b - t) / fade, 0, 1); return e
def tone(f, amp, a, b, fade=1.5, det=0.6):
    return amp * env(a, b, fade) * (np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*(f+det)*t) + .25*np.sin(2*np.pi*2*f*t))
N = lambda m: 440 * 2 ** ((m - 69) / 12)
# 0-16 calm: Fmaj7 pad
for m in [53, 57, 60, 64]: out += tone(N(m), .035, 0, 17)
# ding at 9.0s
d = (t >= 9.0) * np.exp(-(t - 9.0) * 6) * (np.sin(2*np.pi*N(88)*t) + .6*np.sin(2*np.pi*N(95)*t))
out += .18 * d * (t >= 9.0)
# 16-37 tension: low drone + minor cluster
for m in [38, 45]: out += tone(N(m), .05, 16, 38, 2.5, .3)
for m in [62, 63]: out += tone(N(m), .015, 18, 37, 3)
# heartbeat 27-37
for b in np.arange(27.4, 37, .9):
    for off, a in [(0, 1), (.16, .7)]:
        tt = t - (b + off); out += .22 * a * (tt >= 0) * np.exp(-np.clip(tt, 0, None) * 18) * np.sin(2*np.pi*55*t)
# 37-75 warm resolve: Cmaj -> Am -> F -> G -> C
prog = [(37, 47, [48, 55, 60, 64]), (47, 56, [45, 57, 60, 64]), (56, 65, [41, 57, 60, 65]), (65, 70, [43, 55, 59, 62]), (70, 75, [48, 55, 60, 64, 67])]
for a, b, ms in prog:
    for m in ms: out += tone(N(m), .03, a, b + 1.2, 1.8)
out *= np.clip((DUR - t) / 2.5, 0, 1)
out = out / np.max(np.abs(out)) * .5
pcm = (out * 32767).astype(np.int16)
st = np.stack([pcm, pcm], axis=1)
with wave.open('/home/user/video/score.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
print('ok')
