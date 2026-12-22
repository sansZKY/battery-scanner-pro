from PIL import Image, ImageDraw
from pathlib import Path
out=Path('public'); out.mkdir(exist_ok=True)
for size,name in [(192,'icon-192.png'),(512,'icon-512.png'),(180,'apple-touch-icon.png')]:
 im=Image.new('RGB',(size,size),'#101827'); d=ImageDraw.Draw(im)
 m=size//7; d.rounded_rectangle((m,m,size-m,size-m),radius=size//7,fill='#36c9a7')
 # simple battery mark
 x0,y0,x1,y1=size*.30,size*.28,size*.70,size*.72
 d.rounded_rectangle((x0,y0,x1,y1),radius=size*.05,outline='#08251e',width=max(4,size//35))
 d.rectangle((size*.43,size*.20,size*.57,size*.29),fill='#08251e')
 d.rectangle((size*.38,size*.43,size*.62,size*.57),fill='#08251e')
 im.save(out/name)
