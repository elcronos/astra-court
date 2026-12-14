"""Original procedural soundtrack for the 28-second flight in Astra World.

Run with Python, NumPy and SciPy. Uses synthesized waveforms only.
"""
from pathlib import Path
import wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

sr = 48000
length = 28 * sr
rng = np.random.default_rng(26)
music = np.zeros((length, 2))
arena = np.zeros_like(music)
sfx = np.zeros_like(music)


def time(d):
    return np.arange(round(d * sr)) / sr


def sine(cycles):
    return np.sin(2 * np.pi * cycles)


def fade(x, a, r):
    return np.minimum(np.clip(x/a, 0, 1), np.clip((x[-1]-x)/r, 0, 1))


def filter_(x, lo, hi, order=2):
    return sosfilt(butter(order, (lo, hi), btype="bandpass", fs=sr, output="sos"), x)


def noise(x, lo, hi):
    z = filter_(rng.standard_normal(len(x)), lo, hi)
    return z / np.std(z)


def add(bus, t, wave, level, pan=0.):
    i = round(t * sr)
    a, b = max(0, -i), min(len(wave), length-i)
    if b <= a:
        return
    bus[i+a:i+b] += wave[a:b, None] * np.sqrt([1-pan, 1+pan]) * level


def hz(midi):
    return 440 * 2**((midi-69)/12)


# The lead is a soft resonator with a short, slightly inharmonic attack.
def key(t, note, vol, duration=1.0, pan=0):
    x = time(duration * 3.4)
    f = hz(note)
    phase = f*x + .036*np.exp(-8*x)*sine(1.999*f*x)
    y = (sine(phase) + .051*sine(3.005*phase)*np.exp(-4*x)
         + .17*sine(2.002*phase)*np.exp(-2*x) + .022*sine(6.984*phase)*np.exp(-7*x))
    y *= np.exp(-1.7*x/duration)*fade(x, .008, .11)
    add(music, t, y, vol, pan)
    add(music, t+.375, y, vol*.215, -.63)
    add(music, t+.75, y, vol*.096, .72)


def chord(at, root, voices, beat=2., soft=False):
    x = time(beat+.78)
    env = fade(x, .48, .79)**1.35
    for j, note in enumerate(voices):
        f = hz(note)
        for side in [-1, 1]:
            phase = x*(f+side*rng.uniform(.16, .48)) + .024*sine(4.1*x) + rng.random()
            body = sine(phase)+.21*sine(phase*2.001)+.033*sine(phase*4)
            add(music, at-.33, body*env, .013 if soft else .018, .8*side)
        if j in (0, 2):
            key(at+j*.0625, note, .038 if soft else .056, 1.06, j*.26-.25)
    # Low strings plus mid-bass for small speakers.
    f = hz(root)
    x = time(beat+.34)
    v = sine(f*x) + .47*sine(2*f*x)+.22*sine(3*f*x)+.075*sine(5*f*x)
    add(music, at, np.tanh(v)*fade(x,.076,.45)*np.exp(-.29*x), .082 if soft else .145)


def impact(at, vol, root=38):
    x = time(1.36)
    f = hz(root)
    y = sine(f*x+2.1*(1-np.exp(-57*x)))+.28*sine(2.003*f*x)
    body = y*np.exp(-5.7*x) + .14*noise(x,350,1850)*np.exp(-130*x)
    add(music, at, body*fade(x, .0012, .08), vol)


# D minor add9 with a rising second section. Chord changes follow the flights.
for args in [
    (0,38,[50,57,64,65]), (2,34,[53,57,62,65]), (4,29,[53,60,64,69]),
    (6,36,[55,60,62,64]), (8,38,[53,57,62,64],2,True),
    (10,34,[53,58,60,65],2,True), (12,29,[53,57,60,64]),
    (14,36,[55,60,62,64]), (16,38,[57,62,65,69]),
    (18,34,[53,57,62,65],2,True), (20,29,[53,57,60,67]),
    (22,36,[55,60,64,67]), (24,34,[53,57,62,65]), (26,38,[50,57,62,64])
]:
    chord(*args)

for t, f, v in [
    (0,38,.25),(1.5,38,.105),(2,34,.34),(4,41,.14),(5.5,41,.094),
    (6,36,.197),(7.25,36,.143),(8,38,.11),(9,38,.21),
    (11.5,34,.13),(13,41,.14),(14,36,.138),(14.75,36,.105),
    (15.5,36,.114),(16,38,.19),(17.25,38,.123),(17.88,34,.285),
    (20,41,.19),(21.5,41,.124),(22,36,.198),(23,36,.104),
    (24,34,.185),(25.5,38,.194),(26.32,38,.22)
]:
    impact(t,v,f)

for start, sequence, vol in [
    (2.0,[74,69,65,64,62],.064), (6.25,[67,72,74,76],.045),
    (9,[77,76,74],.038), (11.25,[69,74,77],.052),
    (13.25,[69,72,76],.047), (14.75,[79,76,74],.047),
    (17.88,[74,69,65,64,62],.064), (22.25,[67,72,74,76],.05),
    (24.75,[77,76,74],.047), (26.32,[62,69,74],.06)
]:
    for j,n in enumerate(sequence):
        key(start + [0,.375,.75,1.25,1.75][j], n, vol*(1-.09*j), .79, (-1)**j*.29)

for k in range(104):
    t = .25*k
    if (1.7<t<4 or 8.9<t<12 or 17.7<t<20 or 25.2<t):
        continue
    x = time(.126)
    tick = (noise(x,5100,10800)*.53 + noise(x,1300,4200)*.14)*np.exp(-59*x)
    add(music,t,tick*fade(x,.001,.01),.021 if k%2 else .009, .39*(-1)**k)
    if k%8==6:
        add(music,t,noise(x,620,3900)*np.exp(-39*x)*fade(x,.001,.01), .042, .15)


# The space falls away at both freezes, then opens out above the court.
x = time(28)
bed = np.interp(x,[0,.2,1.92,2.14,4,7.16,9,10.9,11.27,11.94,13,15,17.5,17.9,18.2,20,24,25.4,26.3,26.63,27.45,28],
                 [.32,.85,.93,.062,.11,.24,.27,.19,.29,1.49,.85,.66,.77,.29,.06,.09,.41,.94,1.03,1.53,.86,0])
for side in [-1,1]:
    room = (noise(x,185,469)*.018 + noise(x,575,1062)*.010 + noise(x,1430,4100)*.006)
    add(arena,0,room*bed,1,side*.99)
    for t in [11.45,26.54]:
        for j in range(26):
            u = time(rng.uniform(.34,1.66))
            f = rng.uniform(292,612)
            phase=f*u-rng.uniform(12,47)*u**2+.034*sine(6.1*u)
            cheer = (sine(phase)+.29*sine(2*phase))*fade(u,.22,.44)
            add(arena,t+rng.uniform(0,.45),cheer,rng.uniform(.0008,.0025),side*.84)


def passby(t, d, gain, direction):
    # Air movement and a slow resonant glissando.
    x = time(d)
    u = x/d
    for side in [-1,1]:
        r = .5-side*direction*.48*np.cos(u*np.pi)
        windy = noise(x,70,320) + .31*noise(x,540,2140) + .059*noise(x,4800,8700)
        add(sfx,t-.5*d,windy*r*np.sin(np.pi*u)**2,gain,.91*side)
    add(sfx,t-.5*d,sine(x*(73+35*u))*np.sin(np.pi*u)**3,gain*.28)


for args in [(1.96,.59,.084,-1),(4.51,3.92,.031,1),(7.1,1.67,.058,-1),
             (8.92,.63,.063,1),(11.95,1.53,.05,1),(13.61,1.54,.037,-1),
             (15.1,.85,.048,-1),(17.85,.67,.079,1),(19.54,1.72,.056,1),
             (22.6,3.73,.045,-1),(25.45,1.15,.074,1)]:
    passby(*args)


def bounce(t, pan, level):
    x = time(.43)
    f = rng.uniform(127,143)
    phase = x*f+1.22*(1-np.exp(-62*x))
    thump = .9*sine(phase)*np.exp(-19*x)+.28*sine(2.14*phase)*np.exp(-37*x)
    body = noise(x,112,336)*np.exp(-29*x)*.46
    transient = noise(x,480,3270)*np.exp(-106*x)*.55
    add(arena,t,(thump+body+transient)*fade(x,.00085,.018),level,pan)


# Release at source frame 195. Ball minima at source 154, 174, 243,
# 301, 349 and 361. Camera movement is choreographed separately.
for args in [(.36,.15,.232),(1.16,.21,.183),(12.12,-.11,.253),
             (14.44,-.21,.132),(16.36,-.24,.189),(16.84,.06,.228)]:
    bounce(*args)

for t in [.12,.58,1.32,1.63,12.58,13.87,14.24,15.32,16.38,17.3,25.68,26.61,27.25]:
    x = time(rng.uniform(.075,.19))
    phase = rng.uniform(1060,1510)*x+340*x*x+.26*sine(37*x)
    y = (sine(phase)+.52*sine(1.96*phase))*(1+.37*noise(x,47,178))
    add(arena,t,y*fade(x,.047,.06)**1.7,.023,rng.uniform(-.72,.72))

for t,p in [(11.24,.16),(26.32,-.18)]:
    x = time(.36)
    net = noise(x,2900,7900)*np.sin(np.pi*x/.36)**4 + noise(x,660,2020)*np.exp(-11*x)
    add(arena,t-.05,net*fade(x,.021,.14),.071,p)
    for i in range(11):
        y = time(.038)
        add(arena,t+rng.uniform(0,.19),noise(y,1800,8600)*np.exp(-171*y)*fade(y,.001,.01),.045,p)
    y = time(.3)
    ring = sine(y*663)*.44 + sine(y*1072)*.24 + noise(y,380,1660)*.5
    add(arena,t-.013,ring*np.exp(-26*y)*fade(y,.0008,.04),.081,p)

# Decorrelated early reflections and diffuse late tails. Shared low end.
mix = music + arena + sfx
for channel in range(2):
    x = time(1.65)
    ir = noise(x,120,6100)*np.exp(-4.63*x)*fade(x,.058,.12)
    ir /= np.linalg.norm(ir)
    mix[:,channel] += fftconvolve(.16*music[:,channel]+.32*arena[:,channel]+.21*sfx[:,channel],ir)[:length]
    for delay, scale in [(.028,.102),(.061,.073),(.124,.05)]:
        n = round(sr*(delay+channel*.0027))
        mix[n:,channel] += scale*arena[:-n,1-channel]
mix = sosfilt(butter(2,29,'highpass',fs=sr,output='sos'),mix,axis=0)
mix = .828*np.tanh(mix*2.05)*fade(time(28),.033,.78)[:,None]
assert mix.shape == (1344000,2) and np.isfinite(mix).all()
score = Path('/tmp/world/score.wav')
score.parent.mkdir(exist_ok=True)
with wave.open(str(score),'wb') as wav:
    wav.setparams((2,2,sr,length,'NONE','not compressed'))
    wav.writeframes(np.round(32767*mix).astype('<i2').tobytes())
print(score, 'peak',np.max(np.abs(mix)), 'rms',np.sqrt(np.mean(mix**2)))
