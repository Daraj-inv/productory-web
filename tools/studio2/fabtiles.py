"""Fabric photos (STUDIO 32 to 35) -> img/studio/fs-<id>.webp: the threads in grey, repeating without a seam.
The page puts them on the product, on the fabric button and in the close-up, always in the colour of the client."""
import cv2, numpy as np, sys
Z = '/tmp/w2/z/'; D = '/home/user/productory-web/img/studio/'
A = Z + 'stitch_fabric_texture_dataset_generation/'; B = Z + 'stitch_studio_35_fabric_textures/'
F = {'carded': A + 's32_41_cotton_knit_24__screen.jpeg', 'combed': B + '24._combed_jersey__screen.jpeg', 'egyptian': B + '25._egyptian_jersey__screen.jpeg', 'heather': B + '26._heather_jersey__screen.jpeg',
     'dryfit': A + 's32_40_dry_fit__screen.jpeg', 'stretch': A + 's32_18_single_jersey_stretch__screen.jpeg', 'bamboo': B + '28._bamboo_jersey__screen.jpeg', 'modal': B + '29._modal_jersey__screen.jpeg'}
def cut(g, ax, lo, hi, m=40):
    """the size at which the picture repeats best along one axis"""
    if ax: g = g.T
    a = g[:m]; best = min(range(lo, hi), key=lambda s: float(((g[s:s + m] - a) ** 2).mean())); return best
def seam(g, w, h, m=40):
    t = g[:h, :w].copy(); k = np.linspace(0, 1, m)
    t[:m] = t[:m] * k[:, None] + g[h:h + m, :w] * (1 - k[:, None])
    e = g[:h, w:w + m].copy(); e[:m] = e[:m] * k[:, None] + g[h:h + m, w:w + m] * (1 - k[:, None])
    t[:, :m] = t[:, :m] * k[None] + e * (1 - k[None]); return t
for k, f in F.items():
    x = cv2.resize(cv2.imread(f), (1024, 1024), interpolation=cv2.INTER_AREA); g = cv2.cvtColor(x, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    g = g / cv2.GaussianBlur(g, (0, 0), 40 if k != 'heather' else 90); g = g[30:-30, 30:-30]          # even light
    w, h = cut(g, 1, 620, 900), cut(g, 0, 620, 900)
    s = cv2.resize(seam(g, w, h), (560, 560), interpolation=cv2.INTER_AREA); s = s / np.percentile(s, 97) * 250
    cv2.imwrite(D + f'fs-{k}.webp', np.clip(s, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 80]); print(k, w, h)
    cv2.imwrite(f'/tmp/w2/tl/{k}.png', np.tile(np.clip(s, 0, 255).astype(np.uint8), (2, 2))[::2, ::2])
