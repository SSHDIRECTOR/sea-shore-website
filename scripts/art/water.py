"""Render a still for the fixed paper texture. Run from project root with NumPy, SciPy and Pillow."""
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image

# Trace parallel rays through a gently rippled surface onto a shallow floor.
h, w = 1280, 1920
rng = np.random.default_rng(42)
depth = np.zeros((h, w), dtype=np.float32)
for radius, amp in [(120, 4), (55, 1), (23, .08)]:
    noise = rng.standard_normal(depth.shape, dtype=np.float32)
    depth += amp * radius * gaussian_filter(noise, radius, mode='wrap')
dy, dx = np.gradient(depth)
light = np.zeros_like(depth)
for j in range(12):
    y = np.arange(h)[:, None] + rng.random(depth.shape, dtype=np.float32)
    x = np.arange(w)[None, :] + rng.random(depth.shape, dtype=np.float32)
    u = (x + 3400 * dx).astype(int) % w
    v = (y + 3400 * dy).astype(int) % h
    light += np.bincount((v * w + u).ravel(), minlength=w*h).reshape(h, w)
glow = gaussian_filter(light, 2.5) * .65 + gaussian_filter(light, 18) * .35
tone = np.clip((glow - 2) / 25, 0, 1)[..., None]
rgb = np.array([0, 171, 236]) + tone * [255, 84, 19]
Image.fromarray(rgb.astype('uint8')).save(Path('public/forma/water.webp'), quality=85)
