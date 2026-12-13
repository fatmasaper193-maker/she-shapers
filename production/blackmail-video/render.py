import math, subprocess, sys
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance, ImageDraw, ImageFont

W, H, FPS = 1280, 720, 24
SB = '/mnt/user-data/uploads/9a224f51-image.png'
LOGO = '/home/user/he-site/assets/he-shapes-logo.png'
FB = '/tmp/fonts/Abd_Elrady_Pro_Bold.otf'
src = Image.open(SB).convert('RGB')
boxes = {1:(20,204,310,437),2:(327,204,619,437),3:(639,204,910,437),4:(928,204,1218,437),5:(18,630,380,863),6:(402,630,800,863),7:(820,630,1216,863)}
UP = 2560
panels = {}
for k, b in boxes.items():
    p = src.crop(b)
    p = p.resize((UP, round(UP * p.height / p.width)), Image.LANCZOS)
    p = p.filter(ImageFilter.UnsharpMask(radius=3, percent=60, threshold=2))
    panels[k] = p

# scene timings (seconds) from storyboard
S = [(1,0,8),(2,8,16),(3,16,27),(4,27,37),(5,37,47),(6,47,65),(7,65,75)]
T = 0.8  # crossfade
END = 3.0  # end card inside scene 7 last seconds

def ease(x): x = max(0, min(1, x)); return x*x*(3-2*x)
def lerp(a, b, x): return a + (b - a) * x

# camera keyframes per scene: list of (t_frac, zoom, cx, cy) — cx,cy are 0..1 in panel coords
CAM = {
 1: [(0, 1.00, .50, .45), (1, 1.18, .55, .42)],
 2: [(0, 1.05, .45, .55), (.5, 1.35, .48, .50), (1, 1.45, .48, .50)],
 3: [(0, 1.00, .50, .50), (.35, 1.12, .58, .45), (1, 1.20, .60, .45)],
 4: [(0, 1.40, .50, .40), (1, 1.00, .50, .55)],
 5: [(0, 1.25, .60, .45), (1, 1.05, .45, .45)],
 6: [(0, 1.05, .40, .50), (.18, 1.10, .42, .50), (.30, 1.75, .66, .14), (.46, 1.75, .66, .33), (.62, 1.75, .66, .52), (.78, 1.75, .66, .70), (.92, 1.75, .66, .86), (1, 1.10, .50, .50)],
 7: [(0, 1.18, .45, .45), (1, 1.00, .52, .50)],
}
def cam(k, f):
    ks = CAM[k]
    for i in range(len(ks) - 1):
        a, b = ks[i], ks[i+1]
        if a[0] <= f <= b[0]:
            x = ease((f - a[0]) / (b[0] - a[0] or 1))
            return lerp(a[1], b[1], x), lerp(a[2], b[2], x), lerp(a[3], b[3], x)
    return ks[-1][1:]

vign = None
def vignette(strength):
    global vign
    if vign is None:
        y, x = np.ogrid[:H, :W]
        d = np.sqrt(((x - W/2) / (W/2))**2 + ((y - H/2) / (H/2))**2)
        vign = np.clip((d - .55) / .75, 0, 1)
    return vign * strength

def shot(k, lt, dur):
    f = lt / dur
    z, cx, cy = cam(k, f)
    p = panels[k]
    pw, ph = p.size
    # cover 16:9
    base_w = min(pw, ph * W / H)
    cw = base_w / z; ch = cw * H / W
    x0 = min(max(cx * pw - cw/2, 0), pw - cw); y0 = min(max(cy * ph - ch/2, 0), ph - ch)
    # shake on threat (scene 3) and gentle breathing elsewhere
    if k == 3 and 3.0 < lt < 6.0:
        a = 6 * math.sin(lt * 38) * (1 - abs(lt - 4.5) / 1.5)
        x0 += a; y0 += a * .6
    else:
        y0 += math.sin(lt * 1.3) * 3
    x0 = min(max(x0, 0), pw - cw); y0 = min(max(y0, 0), ph - ch)
    img = p.resize((W, H), Image.BICUBIC, box=(x0, y0, x0 + cw, y0 + ch))
    arr = np.asarray(img).astype(np.float32)
    # per-scene grading
    if k == 2:   # phone glow pulse after notification
        pulse = .10 * max(0, math.sin((lt - 1.0) * 3)) if lt > 1 else 0
        arr *= 1 + pulse
    if k == 3:   # cold tension tint grows
        g = ease(lt / 4)
        arr = arr * (1 - .12 * g) + np.array([60, 20, 90]) * .12 * g
    if k == 4:   # desaturate + darker
        gray = arr.mean(axis=2, keepdims=True)
        arr = (arr * .65 + gray * .35) * .88
    if k == 5:   # warm light returning
        w = ease(lt / 5)
        arr = arr * (.82 + .18 * w) + np.array([255, 190, 120]) * .06 * w
    v = {1: .35, 2: .55, 3: .6, 4: .75, 5: .4, 6: .3, 7: .3}[k]
    arr *= (1 - vignette(v))[..., None]
    return np.clip(arr, 0, 255)

# ---------- overlays with Arabic text ----------
def text_layer(lines, size, color=(255,244,230), box=None):
    lay = Image.new('RGBA', (W, H), (0,0,0,0))
    d = ImageDraw.Draw(lay)
    font = ImageFont.truetype(FB, size)
    return lay, d, font

title = Image.new('RGBA', (W, H), (0,0,0,0))
d = ImageDraw.Draw(title)
ft = ImageFont.truetype(FB, 64); fs = ImageFont.truetype(FB, 30)
t1, t2 = 'الابتزاز الإلكتروني', 'قصة قصيرة من هي Shapes'
d.rounded_rectangle((W-560, H-210, W-60, H-70), radius=28, fill=(75,29,114,225))
d.text((W-90, H-150), t1, font=ft, fill=(255,244,230), anchor='rs', direction='rtl', language='ar')
d.text((W-90, H-100), t2, font=fs, fill=(255,183,3), anchor='rs', direction='rtl', language='ar')
title = np.asarray(title).astype(np.float32)

endc = Image.new('RGB', (W, H), (75,29,114))
d = ImageDraw.Draw(endc)
d.ellipse((-200, H-300, 500, H+400), fill=(123,63,168))
d.ellipse((W-260, -220, W+220, 260), fill=(176,74,168))
logo = Image.open(LOGO).convert('RGBA'); logo.thumbnail((200, 200))
endc.paste(logo, (W//2 - logo.width//2, 110), logo)
f1 = ImageFont.truetype(FB, 72); f2 = ImageFont.truetype(FB, 34)
d.text((W//2, 420), 'إنتِ مش لوحدك', font=f1, fill=(255,244,230), anchor='ms', direction='rtl', language='ar')
d.text((W//2, 485), 'اطلبي المساعدة من صفحة الابتزاز على هي', font=f2, fill=(255,183,3), anchor='ms', direction='rtl', language='ar')
for i, c in enumerate([(255,183,3), (255,107,139)]):
    cxp = W//2 - 22 + i*44
    d.polygon([(cxp, 540), (cxp+14, 554), (cxp, 568), (cxp-14, 554)], fill=c)
endc = np.asarray(endc).astype(np.float32)

def frame(t):
    # find scene
    for i, (k, a, b) in enumerate(S):
        if a <= t < b or (i == len(S) - 1 and t >= a):
            break
    out = shot(k, t - a, b - a)
    # crossfade from previous scene's tail
    if i > 0 and t - a < T:
        pk, pa, pb = S[i-1]
        prev = shot(pk, t - pa, pb - pa)
        x = ease((t - a) / T)
        out = prev * (1 - x) + out * x
    if t < 6:  # title lower third
        al = ease(min((t - .6) / .6, (5.4 - t) / .6)) if .6 < t < 5.4 else 0
        a_ = title[..., 3:4] / 255 * al
        out = out * (1 - a_) + title[..., :3] * a_
    if t > 75 - END:
        x = ease((t - (75 - END)) / .9)
        out = out * (1 - x) + endc * x
    # fade in/out
    if t < .6: out *= t / .6
    if t > 74.4: out *= max(0, (75 - t) / .6)
    return out.astype(np.uint8)

if __name__ == '__main__':
    outp = sys.argv[1]
    total = int(75 * FPS)
    ff = subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',
                           '-i','/home/user/video/score.wav','-c:v','libx264','-preset','slow','-crf','23','-pix_fmt','yuv420p',
                           '-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart',outp], stdin=subprocess.PIPE)
    for n in range(total):
        ff.stdin.write(frame(n / FPS).tobytes())
        if n % 240 == 0: print(n, flush=True)
    ff.stdin.close(); ff.wait()
    # poster + preview frames
    Image.fromarray(frame(3.0)).save('/home/user/video/poster.jpg', quality=85)
    for tt in [4, 12, 21, 32, 42, 50, 58, 70, 74]:
        Image.fromarray(frame(tt)).save(f'/tmp/vf_{tt}.jpg', quality=80)
