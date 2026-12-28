import numpy as np
from PIL import Image
W,H=4200,1480
x=np.linspace(0,1,W)
pic=np.full((H,W,3),9.)
rng=np.random.default_rng(7)
for j in range(4):
 last=None
 for t in np.linspace(0,1,1600):
  y=(.36+j*.128+.16*t+.195*np.sin(6*x+1.8*j+2.6*t)+.085*np.cos(10*x+4*t+j)+.055*np.sin(2*x+t*3))
  if last is None:last=y
  l=np.clip(1-abs(y-last)*1850,0,1)
  last=y
  strength=(.25+.75*np.cos(5*x+2*t+j)**2)*(.25+.75*np.cos(t*5+j)**2)
  c=(.15+1.3*l**3+.62*np.exp(-t*18)+.46*np.exp((t-1)*18))*strength
  c*=(.24+.76*(t*195%1)**3)
  col=np.array([194,211,236])+(np.array([69,4,-58])*np.exp(-((x-.68+.1*j)/.2)**2)[:,None])
  idx=(y*H).astype(int).clip(0,H-2)
  for k in range(2):
   z=pic[idx+k,np.arange(W)]
   pic[idx+k,np.arange(W)]=.39*z+.61*(c[:,None]*col+9)
pic=9+3.4*(pic-9)*np.clip(np.linspace(0,1,H)[:,None,None]*8,0,1)*np.clip(np.linspace(1,0,H)[:,None,None]*5,0,1)
a=Image.fromarray(pic.clip(0,255).astype('uint8'));a.resize((2400,846),1).save('public/silk.webp',quality=93);a.resize((720,254),1).save('../sample.jpg',quality=94)
