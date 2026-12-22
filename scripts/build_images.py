"""Build optimised WebP + AVIF image sets for Jaiswal Tempo Service.

Usage: python3 scripts/build_images.py
Source photos live in assets-src/; outputs go to public/images/.
"""
import os
from PIL import Image

SRC = 'assets-src'
OUT = 'public/images'
os.makedirs(OUT, exist_ok=True)

# base filename -> (source file, widths)
PHOTOS = {
    'indian-trucks-highway-sunset-ayodhya-tempo': ('hero-tempo.jpg', [480, 768, 940]),
    'house-shifting-loading-furniture-tempo-ayodhya': ('moving-furniture.jpg', [480, 768, 940]),
    'family-moving-household-goods-ayodhya': ('family-moving.jpg', [480, 768, 940]),
    'commercial-goods-delivery-van-ayodhya': ('commercial-goods.jpg', [480, 768, 940]),
    'indian-truck-highway-goods-transport': ('transport-road.jpg', [480, 768, 867]),
    'indian-mini-truck-goods-transport-ayodhya': ('mini-truck.jpg', [480, 768, 940]),
    'cargo-three-wheeler-pickup-ayodhya': ('cargo-auto.jpg', [480, 768, 940]),
    'pickup-goods-loading-india-street': ('pickup-truck.jpg', [480, 768, 940]),
    'ayodhya-temple-facade-uttar-pradesh': ('ayodhya.jpg', [480, 768, 867]),
}


def emit(im, base, widths, webp_q=72, avif_q=52):
    for w in widths:
        if w >= im.width:
            r = im
        else:
            h = round(im.height * w / im.width)
            r = im.resize((w, h), Image.LANCZOS)
        r.save(f'{OUT}/{base}-{w}.webp', 'WEBP', quality=webp_q, method=6)
        r.save(f'{OUT}/{base}-{w}.avif', 'AVIF', quality=avif_q, speed=4)
    print('built', base, widths, 'orig', im.size)


for base, (src, widths) in PHOTOS.items():
    im = Image.open(os.path.join(SRC, src)).convert('RGB')
    emit(im, base, widths)

banner = Image.open('uploads/1797918759263_rem35gdr8.jpg').convert('RGB')
emit(banner, 'jaiswal-tempo-service-banner-ayodhya', [640, 960, 1600], webp_q=78, avif_q=55)

# --- JTS logo cropped from the banner (white background, used on light surfaces)
logo = banner.crop((28, 14, 388, 250))
logo.save(f'{OUT}/jts-logo-jaiswal-tempo-service.png', optimize=True)
logo.save(f'{OUT}/jts-logo-jaiswal-tempo-service.webp', 'WEBP', quality=88, method=6)
print('built logo', logo.size)

# --- JTS-branded mini truck cropped from the banner, with banner lettering removed
truck = banner.crop((0, 230, 850, 760)).copy()
from PIL import ImageDraw
d = ImageDraw.Draw(truck)
# remove "Tampo" lettering and red speed lines (above the cab)
d.rectangle([484, 0, 850, 112], fill=(255, 255, 255))
d.rectangle([645, 112, 850, 184], fill=(255, 255, 255))
# remove the red swoosh at the top-left of the crop
d.rectangle([92, 0, 232, 44], fill=(255, 255, 255))
# remove banner swooshes at the bottom corners using sampled road colour
road = truck.getpixel((200, 492))
truck = truck.crop((0, 0, 850, 500))
d = ImageDraw.Draw(truck)
d.polygon([(0, 500), (0, 448), (80, 500)], fill=road)
d.polygon([(850, 500), (850, 452), (770, 500)], fill=road)
emit(truck, 'jts-tata-ace-mini-truck-ayodhya', [480, 768, 850], webp_q=80, avif_q=58)
truck.save('/tmp/crops/truck_final.png')
