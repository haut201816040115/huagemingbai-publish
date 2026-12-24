"""用光03: a white head (sphere) above a coloured ground lit by the sun.
Face colour = direct sun + sky + one bounce from the ground (carries the ground colour)."""
import numpy as np

BG = np.array([0x0B, 0x0B, 0x0C]) / 255.0
R_HEAD = 0.5

def _n(v):
    return v / np.linalg.norm(v, axis=-1, keepdims=True)

F = _n(np.array([0.0, -0.22, -1.0]))
RT = np.array([1.0, 0, 0]); UP = np.cross(RT, F); UP /= np.linalg.norm(UP)
SUN = _n(np.array([-0.45, 1.0, 0.35]))          # direction towards the sun

_g = np.linspace(-3.8, 3.8, 34)
GX, GZ = np.meshgrid(_g, _g)
GP = np.stack([GX.ravel(), np.zeros(GX.size), GZ.ravel()], -1).astype(np.float32)
DA = (_g[1] - _g[0]) ** 2

def _sun_vis(P, hc):
    """1 where P sees the sun (not blocked by the head)"""
    oc = P - hc
    b = np.sum(oc * SUN, -1); c = np.sum(oc * oc, -1) - R_HEAD ** 2
    disc = b * b - c
    t = -b - np.sqrt(np.maximum(disc, 0))
    return np.where((disc > 0) & (t > 1e-3), 0.0, 1.0)

def render(W, H, head_y, ground_rgb, target=(0.0, 1.0, 0.0), scale=230.0, expo=0.95, fade_r=3.2):
    target = np.array(target, float)
    alb = np.array(ground_rgb, np.float32)
    hc = np.array([0.0, head_y, 0.0], np.float32)
    xs = (np.arange(W) + 0.5 - W / 2) / scale
    ys = -(np.arange(H) + 0.5 - H / 2) / scale
    X, Y = np.meshgrid(xs, ys)
    O = target + X[..., None] * RT + Y[..., None] * UP - 30 * F
    D = np.broadcast_to(F, O.shape)
    oc = O - hc
    b = np.sum(oc * D, -1); c = np.sum(oc * oc, -1) - R_HEAD ** 2
    disc = b * b - c
    hit = disc > 0
    th = -b - np.sqrt(np.maximum(disc, 0))
    tg = -O[..., 1] / np.minimum(D[..., 1], -1e-6)
    img = np.zeros((H, W, 3), np.float32)
    alpha = np.zeros((H, W), np.float32)
    # ground pixels
    Pg = O + D * tg[..., None]
    vis_g = _sun_vis(Pg, hc)
    Eg = SUN[1] * vis_g + 0.25
    rg = np.hypot(Pg[..., 0], Pg[..., 2])
    gm = np.clip((fade_r - rg) / 1.2, 0, 1); gm = gm * gm * (3 - 2 * gm)
    gcol = alb[None, None, :] * Eg[..., None] * expo
    img = np.where((~hit)[..., None], gcol, img)
    alpha = np.where(~hit, gm, alpha)
    # head pixels
    if hit.any():
        P = (O + D * th[..., None])[hit].astype(np.float32)
        N = ((P - hc) / R_HEAD).astype(np.float32)
        direct = np.maximum(N @ SUN.astype(np.float32), 0)[:, None] * np.ones(3, np.float32)
        sky = (0.18 * (0.5 + 0.5 * N[:, 1]))[:, None] * np.array([0.85, 0.9, 1.0], np.float32)
        # one bounce from the ground patches
        ground_rad = (alb[None, :] * (SUN[1] * _sun_vis(GP, hc) + 0.25)[:, None] / np.pi).astype(np.float32)
        bounce = np.zeros((len(P), 3), np.float32)
        for i0 in range(0, len(GP), 128):
            g = GP[i0:i0 + 128]
            v = g[None, :, :] - P[:, None, :]
            d2 = np.sum(v * v, -1)
            l = v / np.sqrt(d2)[..., None]
            cos_p = np.maximum(np.sum(N[:, None, :] * l, -1), 0)
            cos_g = np.maximum(-l[..., 1], 0)
            w = cos_p * cos_g / d2 * DA
            bounce += w @ ground_rad[i0:i0 + 128]
        col = 0.88 * (direct + sky + bounce) * expo
        img[hit] = col
        alpha[hit] = 1.0
    img = np.clip(img, 0, 1) ** (1 / 1.5)
    def proj(p):
        q = np.array(p) - target
        return W / 2 + np.dot(q, RT) * scale, H / 2 - np.dot(q, UP) * scale
    sun_xy = proj(hc + SUN * 3.0)
    head_xy = proj(hc)
    return img, alpha, sun_xy, (head_xy[0], head_xy[1], R_HEAD * scale)

def bottom_tint(head_y, ground_rgb):
    """colour of the lowest visible point of the face (for checks)"""
    img, a, s, h = render(200, 200, head_y, ground_rgb, target=(0, head_y, 0), scale=150)
    return img[150, 100]
