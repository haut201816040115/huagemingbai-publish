"""Room scene for 用光02: a head (sphere) lit by a window (rectangular area light),
a cluttered back wall and a floor. Exposure is locked to the lit side of the face."""
import numpy as np

BG = np.array([0x0B, 0x0B, 0x0C]) / 255.0
INK = np.array([0xF4, 0xF4, 0xF2]) / 255.0

XW = -3.2                     # window plane x
WIN_Y = (0.8, 2.5)
WIN_Z = (-1.4, 0.6)
WALL_Z = -4.0
HEAD_R = 0.42
HEAD_Y = 1.55

def _norm(v):
    return v / np.linalg.norm(v, axis=-1, keepdims=True)

F = _norm(np.array([0.0, -0.12, -1.0]))
RT = np.array([1.0, 0.0, 0.0])
UP = np.cross(RT, F); UP /= np.linalg.norm(UP)

_gy, _gz = np.meshgrid(np.linspace(*WIN_Y, 7), np.linspace(*WIN_Z, 8))
LP = np.stack([np.full(_gy.size, XW), _gy.ravel(), _gz.ravel()], -1).astype(np.float32)
LN = np.array([1.0, 0, 0], np.float32)

# clutter on the back wall: (x0, x1, y0, y1, albedo)
rng = np.random.default_rng(3)
CLUTTER = []
for x0, x1, y0, y1, a in [(-2.6, -1.2, 0.0, 0.9, 0.59), (-1.0, 0.4, 0.0, 1.3, 0.85), (0.6, 2.2, 0.0, 0.7, 0.55),
                          (-2.4, -1.5, 2.1, 2.8, 0.99), (-1.2, 1.4, 1.8, 1.95, 0.71), (-0.9, -0.5, 1.95, 2.5, 0.93),
                          (-0.3, 0.2, 1.95, 2.35, 0.63), (0.35, 1.0, 1.95, 2.6, 1.00), (1.5, 2.4, 1.0, 2.9, 0.79),
                          (-2.8, -2.0, 1.0, 1.7, 0.91), (1.6, 2.2, 1.2, 1.5, 0.51), (-0.6, 0.9, 0.5, 0.6, 0.15)]:
    CLUTTER.append((x0, x1, y0, y1, a))

def wall_albedo(x, y):
    alb = np.full(x.shape, 0.86, np.float32)
    for x0, x1, y0, y1, a in CLUTTER:
        m = (x >= x0) & (x <= x1) & (y >= y0) & (y <= y1)
        alb = np.where(m, a, alb)
    return alb

_geo_cache = {}

def _geometry(W, H, target, scale):
    key = (W, H, tuple(np.round(target, 4)), round(scale, 3))
    if key in _geo_cache:
        return _geo_cache[key]
    xs = (np.arange(W) + 0.5 - W / 2) / scale
    ys = -(np.arange(H) + 0.5 - H / 2) / scale
    X, Y = np.meshgrid(xs, ys)
    O = target + X[..., None] * RT + Y[..., None] * UP - 30 * F
    D = np.broadcast_to(F, O.shape)
    tw = (WALL_Z - O[..., 2]) / D[..., 2]
    tf = np.where(D[..., 1] < 0, -O[..., 1] / np.minimum(D[..., 1], -1e-6), np.inf)
    use_w = tw < tf
    t = np.where(use_w, tw, tf)
    P = O + D * t[..., None]
    N = np.where(use_w[..., None], np.array([0, 0, 1.0]), np.array([0, 1.0, 0]))
    alb = np.where(use_w, wall_albedo(P[..., 0], P[..., 1]), 0.32).astype(np.float32)
    # nothing behind the window plane / beyond the room
    inside = (P[..., 0] > XW) & (P[..., 0] < 3.2)
    Pf, Nf = P.astype(np.float32), N.astype(np.float32)
    Es = irradiance(Pf, Nf)
    g = (O, D, Pf, Nf, alb, inside, Es)
    _geo_cache[key] = g
    return g

def irradiance(P, N, head_c=None):
    E = np.zeros(P.shape[:-1], np.float32)
    for L in LP:
        v = L - P
        dd = np.sum(v * v, -1)
        l = v / np.sqrt(dd)[..., None]
        ndl = np.maximum(np.sum(N * l, -1), 0)
        cl = np.maximum(-np.sum(l * LN, -1), 0)
        e = ndl * cl / dd
        if head_c is not None:
            oc = P - head_c
            b = np.sum(oc * l, -1)
            c = np.sum(oc * oc, -1) - HEAD_R ** 2
            disc = b * b - c
            tt = -b - np.sqrt(np.maximum(disc, 0))
            e = np.where((disc > 0) & (tt > 1e-3), 0, e)
        E += e
    return E / len(LP)

def render(W, H, head_x, target=(-0.7, 1.6, 0.35), scale=165.0, expo=0.9):
    target = np.array(target, dtype=float)
    O, D, P, N, alb, inside, E = _geometry(W, H, target, scale)
    hc = np.array([head_x, HEAD_Y, 0.0], np.float32)
    # head
    oc = O - hc
    b = np.sum(oc * D, -1); c = np.sum(oc * oc, -1) - HEAD_R ** 2
    disc = b * b - c
    hit = disc > 0
    th = -b - np.sqrt(np.maximum(disc, 0))
    Ph = (O + D * th[..., None]).astype(np.float32)
    Nh = ((Ph - hc) / HEAD_R).astype(np.float32)
    Eh = np.zeros(hit.shape, np.float32)
    if hit.any():
        Eh[hit] = irradiance(Ph[hit][None], Nh[hit][None])[0]
    # exposure locked on the lit side of the face
    pref = (hc + np.array([-HEAD_R, 0, 0], np.float32))[None, None, :]
    e0 = irradiance(pref, np.array([[[-1.0, 0, 0]]], np.float32))[0, 0]
    k = expo / max(e0, 1e-6)
    v = np.where(hit, 0.02 + 0.95 * Eh * k, alb * E * k)
    v = np.where(inside | hit, v, 0)
    v = np.clip(v, 0, 1) ** (1 / 1.25)
    img = BG + (INK - BG) * v[..., None]
    # window position in screen
    def proj(p):
        q = np.array(p) - target
        return W / 2 + np.dot(q, RT) * scale, H / 2 - np.dot(q, UP) * scale
    w0 = proj((XW, WIN_Y[0], 0.0)); w1 = proj((XW, WIN_Y[1], 0.0))
    head = proj((head_x, HEAD_Y, 0.0))
    return img.astype(np.float32), (w0, w1), (head[0], head[1], HEAD_R * scale)

def ratio(head_x):
    """wall-centre brightness relative to face"""
    hc = np.array([head_x, HEAD_Y, 0.0], np.float32)
    e0 = irradiance(np.array([[hc + [-HEAD_R, 0, 0]]], np.float32), np.array([[[-1.0, 0, 0]]], np.float32))[0, 0]
    ew = irradiance(np.array([[[0.0, 1.5, WALL_Z]]], np.float32), np.array([[[0, 0, 1.0]]], np.float32))[0, 0]
    return ew / e0
