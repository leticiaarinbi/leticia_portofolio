import sys
import time
from PIL import Image
from rembg import remove, new_session

print("1. Opening image...", flush=True)
input_path = "public/assets/images/profile.jpeg"
output_path = "public/assets/images/profile.png"

img = Image.open(input_path)
print(f"2. Image loaded: size={img.size}, mode={img.mode}", flush=True)

max_dim = 1600
if max(img.size) > max_dim:
    scale = max_dim / max(img.size)
    new_size = (int(img.size[0] * scale), int(img.size[1] * scale))
    print(f"Resizing to {new_size} for fast inference...", flush=True)
    img = img.resize(new_size, Image.Resampling.LANCZOS)

print("3. Initializing u2net model...", flush=True)
t0 = time.time()
session = new_session("u2net")
print(f"Model ready in {time.time()-t0:.2f}s", flush=True)

print("4. Removing background...", flush=True)
t1 = time.time()
output = remove(img, session=session)
print(f"Background removed in {time.time()-t1:.2f}s", flush=True)

print(f"5. Saving PNG to {output_path}...", flush=True)
output.save(output_path, "PNG")
output.save("assets/images/profile.png", "PNG")
print("6. ALL DONE!", flush=True)
