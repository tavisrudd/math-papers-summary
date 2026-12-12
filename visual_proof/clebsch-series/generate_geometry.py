import itertools
from pathlib import Path
import numpy as np
import sympy as sp
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.collections import PolyCollection
from matplotlib.colors import to_rgb
from skimage.measure import marching_cubes

root = Path(__file__).resolve().parent
C = sp.Matrix([[0,1,1,1,-1,-1],[1,0,-1,-1,-1,-1],[1,-1,0,1,1,-1],[1,-1,1,0,-1,1],[-1,-1,1,-1,0,-1],[-1,-1,-1,1,-1,0]])
assert C*C == 5*sp.eye(6)
u,v=sp.symbols('u v')
x=[u,v,1,2-u,v+1,-2*v-4]
assert sp.expand(sum(x))==0
c=sp.expand(sum(C[i,j]*C[j,k]*C[k,i]*x[i]*x[j]*x[k] for i,j,k in itertools.combinations(range(6),3)))
s=sp.expand(sum(a**3 for a in x))
q=np.linspace(-5,5,1001)
U,V=np.meshgrid(q,q)
fig, ax=plt.subplots()
parts=[]
for j,(f,color) in enumerate([(c,'blue'),(s,'ink'),(5*s-3*sp.sqrt(5)*c,'red'),(5*s+3*sp.sqrt(5)*c,'gold')]):
    contour=ax.contour(U,V,sp.lambdify((u,v),f,'numpy')(U,V),[0])
    curves=contour.allsegs[0]
    ax.clear()
    lines=[r'\begin{scope}[xshift='+str(j*6.45)+'cm,x=.45cm,y=.45cm]',r'\draw[muted!35!white,line width=.35pt] (-5,-5) rectangle (5,5);',r'\draw[muted!35!white,line width=.35pt] (-5,0)--(5,0) (0,-5)--(0,5);']
    for a in (-5,0,5):
        lines.append(fr'\node[below,font=\scriptsize,text=muted] at ({a},-5) {{{a}}};')
    for a in (-5,5):
        lines.append(fr'\node[left,font=\scriptsize,text=muted] at (-5,{a}) {{{a}}};')
    lines += [r'\node[right,font=\scriptsize,text=muted] at (5,0) {$u$};',r'\node[above,font=\scriptsize,text=muted] at (0,5) {$v$};']
    for path in curves:
        if len(path)<2:continue
        # The underlying plane section is exact; the drawing uses interpolated contour points.
        coords=' '.join(f'({a:.5f},{b:.5f})' for a,b in path[::3]) + f' ({path[-1,0]:.5f},{path[-1,1]:.5f})'
        lines.append(fr'\draw[{color},line width=1.05pt] plot coordinates {{ {coords} }};')
    title=[r'Conference / $c=0$',r'Segre / $s=0$',r'Chordal / $5s-3\sqrt5\,c=0$',r'Chordal / $5s+3\sqrt5\,c=0$'][j]
    lines += [fr'\node[below,font=\small] at (0,-5.9) {{{title}}};',r'\end{scope}']
    parts.extend(lines)
plt.close(fig)
(root/'sections.tex').write_text('\n'.join(parts)+'\n')

# A bounded real affine patch of the diagonal Clebsch cubic surface.
# Set z_4=1, z_3=-1-u-v-w and retain u,v,w within a cube.
a,b=-2.8,2.8
N=81
axis=np.linspace(a,b,N)
U,V,W=np.meshgrid(axis,axis,axis,indexing='ij')
F=U**3+V**3+W**3+(-1-U-V-W)**3+1
verts,faces,_,_=marching_cubes(F,level=0,spacing=((b-a)/(N-1),)*3)
verts+=a
# Orthographic projection, with painter ordering and shading from the polynomial normal.
view=np.array([5.,-7.,4.3]);view/=np.linalg.norm(view)
right=np.cross(np.array([0.,0.,1.]),view);right/=np.linalg.norm(right)
up=np.cross(view,right)
projected=verts@np.stack([right,up],axis=1)
centres=verts[faces].mean(axis=1)
q3=-1-centres.sum(axis=1)
normal=3*(centres**2-q3[:,None]**2)
normal/=np.maximum(np.linalg.norm(normal,axis=1)[:,None],1e-12)
light=np.array([.5,-.45,.74]);light/=np.linalg.norm(light)
shade=np.abs(normal@light)
base=np.array(to_rgb('#254C87'))
colors=1-(1-base)*(.27+.62*shade[:,None])
order=np.argsort(centres@view)
fig,ax=plt.subplots(figsize=(4.8,3.4))
ax.add_collection(PolyCollection(projected[faces[order]],facecolors=colors[order],edgecolors=colors[order],linewidth=.22,antialiased=False))
ax.set_aspect('equal');ax.autoscale_view();ax.axis('off')
fig.subplots_adjust(left=0,right=1,bottom=0,top=1)
fig.savefig(root/'clebsch-surface.pdf',bbox_inches='tight',pad_inches=.03)
plt.close(fig)
