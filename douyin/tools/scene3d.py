"""Tiny numpy ray tracer: sphere on a ground plane lit by a disc area light.
Returns an RGB float image (0..1 tonal value) plus screen positions of light."""
import numpy as np

BG = np.array([0x0B, 0x0B, 0x0C]) / 255.0
INK = np.array([0xF4, 0xF4, 0xF2]) / 255.0

SPH_C = np.array([0.0, 1.0, 0.0])
SPH_R = 1.0

def _norm(v):
    return v / np.linalg.norm(v, axis=-1, keepdims=True)

# camera
F = _norm(np.array([0.0, -0.30, -1.0]))
RT = np.array([1.0, 0.0, 0.0])
UP = np.cross(RT, F)
UP = UP / np.linalg.norm(UP)

def disc_samples(n=72):
    i = np.arange(n) + 0.5
    r = np.sqrt(i / n)
    th = i * np.pi * (3 - np.sqrt(5))
    return np.stack([r * np.cos(th), r * np.sin(th)], -1)

SAMPLES = disc_samples(40)

def light_dir():
    return _norm(np.array([-0.70, 0.62, 0.55]))

def light_points(dist, R):
    d = light_dir()
    c = SPH_C + d * dist
    # disc faces the sphere: basis perpendicular to d
    a = _norm(np.cross(d, np.array([0, 1.0, 0])))
    b = np.cross(a, d)
    pts = c + R * (SAMPLES[:, :1] * a + SAMPLES[:, 1:] * b)
    return c, pts

def project(p, target, scale, W, H):
    q = p - target
    x = W / 2 + np.dot(q, RT) * scale
    y = H / 2 - np.dot(q, UP) * scale
    return x, y

def render(W, H, dist, R, target=(0.55, 0.75, 0.0), scale=170.0, ss=1):
    """scale: pixels per world unit. Returns (img HxWx3 float rgb, mask alpha, light screen (x,y,rpx))."""
    target = np.array(target)
    Ws, Hs = W * ss, H * ss
    sc = scale * ss
    xs = (np.arange(Ws) + 0.5 - Ws / 2) / sc
    ys = -(np.arange(Hs) + 0.5 - Hs / 2) / sc
    X, Y = np.meshgrid(xs, ys)
    O = target + X[..., None] * RT + Y[..., None] * UP - 30 * F
    D = np.broadcast_to(F, O.shape)
    # sphere hit
    oc = O - SPH_C
    b = np.sum(oc * D, -1)
    c = np.sum(oc * oc, -1) - SPH_R ** 2
    disc = b * b - c
    hit_s = disc > 0
    ts = np.where(hit_s, -b - np.sqrt(np.maximum(disc, 0)), np.inf)
    # ground hit y=0
    tg = np.where(D[..., 1] < 0, -O[..., 1] / np.minimum(D[..., 1], -1e-6), np.inf)
    use_s = ts < tg
    t = np.where(use_s, ts, tg)
    P = O + D * t[..., None]
    N = np.where(use_s[..., None], (P - SPH_C) / SPH_R, np.array([0, 1.0, 0]))
    lc, LP = light_points(dist, R)
    # irradiance, normalised so that brightness is independent of distance
    E = np.zeros(P.shape[:2], np.float32)
    ld = light_dir()
    ocx = (P + N * 1e-4 - SPH_C).astype(np.float32)
    cc = np.sum(ocx * ocx, -1) - SPH_R ** 2
    ground = ~use_s
    Pf = (P + N * 1e-4).astype(np.float32)
    for L in LP:
        v = L - Pf
        dd = np.sum(v * v, -1)
        l = v / np.sqrt(dd)[..., None]
        ndl = np.maximum(np.sum(N * l, -1), 0)
        # disc emits toward sphere (cosine at the light)
        cl = np.maximum(np.sum(l * ld, -1), 0)
        # shadow test for ground points: segment P->L intersects sphere?
        bb = np.sum(ocx * l, -1)
        dsc = bb * bb - cc
        tt = -bb - np.sqrt(np.maximum(dsc, 0))
        occl = (dsc > 0) & (tt > 1e-3) & ground
        E += np.where(occl, 0, ndl * cl / dd)
    E *= (dist ** 2) / len(LP)
    alb = np.where(use_s, 0.92, 0.55)
    v = 0.03 + alb * E * 0.78
    v = np.clip(v, 0, 1) ** (1 / 1.6)
    # ground fade far away (keeps the plane from filling the frame)
    rg = np.hypot(P[..., 0] - 0.6, P[..., 2] + 0.4)
    gmask = np.clip((5.2 - rg) / 1.8, 0, 1)
    gmask = gmask * gmask * (3 - 2 * gmask)
    alpha = np.where(use_s, 1.0, gmask)
    if ss > 1:
        v = v.reshape(H, ss, W, ss).mean((1, 3))
        alpha = alpha.reshape(H, ss, W, ss).mean((1, 3))
    img = BG + (INK - BG) * v[..., None]
    lx, ly = project(lc, target, scale, W, H)
    return img, alpha, (lx, ly, R * scale)
