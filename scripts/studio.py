"""Rebuild the explanatory metal models with Blender 5.x in background mode.

blender -b --factory-startup -P scripts/studio.py -- gear train bearing
Use ATLAS_RENDER to choose the render folder. These are visual teaching models,
not production fits, manufacturing dimensions or rating calculations.
"""
import bpy, math, os, sys
from mathutils import Vector
from math import sin, cos, sqrt, pi, atan, radians
from pathlib import Path

out=Path(os.getenv("ATLAS_RENDER","artwork")).resolve()
out.mkdir(exist_ok=True,parents=True)
sc=bpy.context.scene
sc.render.engine="CYCLES"
prefs=bpy.context.preferences.addons["cycles"].preferences
for kind in ["OPTIX","CUDA","HIP","METAL"]:
    try:
        prefs.compute_device_type=kind
        prefs.get_devices()
        devices=[d for d in prefs.devices if d.type==kind]
        if devices:
            for d in prefs.devices:
                d.use=d.type==kind
            sc.cycles.device="GPU"
            break
    except (TypeError,RuntimeError):
        pass
sc.cycles.samples=int(os.getenv("ATLAS_SAMPLES","44"))
sc.cycles.use_denoising=True
sc.cycles.max_bounces=7
sc.cycles.adaptive_threshold=.018
sc.render.film_transparent=True
sc.render.image_settings.file_format='PNG'
sc.render.image_settings.color_mode='RGBA'
sc.render.resolution_percentage=int(os.getenv("ATLAS_SCALE","100"))
sc.view_settings.view_transform='AgX'
sc.view_settings.look='AgX - Medium High Contrast'
sc.view_settings.exposure=-.4
sc.world.use_nodes=True
wn=sc.world.node_tree
bg=wn.nodes.get("Background")
bg.inputs['Strength'].default_value=.28
env=wn.nodes.new("ShaderNodeTexEnvironment")
env.image=bpy.data.images.load(str(Path(bpy.utils.resource_path('LOCAL'))/'datafiles/studiolights/world/studio.exr'))
wn.links.new(env.outputs[0],bg.inputs[0])

def surface(name,col,rough=.24,metal=1,grain=False):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    tree=m.node_tree
    bs=tree.nodes.get('Principled BSDF')
    bs.inputs['Base Color'].default_value=(*col,1)
    bs.inputs['Metallic'].default_value=metal
    bs.inputs['Roughness'].default_value=rough
    if grain:
        coord=tree.nodes.new("ShaderNodeTexCoord")
        noise=tree.nodes.new("ShaderNodeTexNoise")
        noise.inputs['Scale'].default_value=160
        noise.inputs['Detail'].default_value=2
        tree.links.new(coord.outputs['Object'],noise.inputs[0])
        blend=tree.nodes.new("ShaderNodeMapRange")
        blend.inputs['To Min'].default_value=rough-.065
        blend.inputs['To Max'].default_value=rough+.085
        tree.links.new(noise.outputs['Fac'],blend.inputs[0])
        tree.links.new(blend.outputs[0],bs.inputs['Roughness'])
        wave=tree.nodes.new('ShaderNodeTexWave')
        wave.wave_type='RINGS'
        wave.rings_direction='Z'
        wave.inputs['Scale'].default_value=55
        tree.links.new(coord.outputs['Object'],wave.inputs[0])
        bump=tree.nodes.new('ShaderNodeBump')
        bump.inputs['Strength'].default_value=.14
        bump.inputs['Distance'].default_value=.0009
        tree.links.new(wave.outputs[0],bump.inputs['Height'])
        tree.links.new(bump.outputs[0],bs.inputs['Normal'])
    return m

steel=surface('Ground steel',(.54,.59,.65),.245,1,True)
silver=surface('Satin steel',(.74,.78,.82),.28,1,True)
ball=surface('Polished steel',(.8,.83,.86),.125)
gun=surface('Oxide steel',(.155,.19,.235),.255,1,True)
black=surface('Manganese finish',(.055,.07,.087),.31,.9)
copper=surface('Copper',(.94,.344,.135),.26,1,True)
gold=surface('Bronze cage',(.85,.48,.19),.27,1,True)
paint=surface('Orange enamel',(.98,.12,.013),.31,.26)

def mesh(name,v,f,mat,bev=0,angle=.36):
    m=bpy.data.meshes.new(name)
    m.from_pydata(v,[],f)
    m.update()
    o=bpy.data.objects.new(name,m)
    sc.collection.objects.link(o)
    o.data.materials.append(mat)
    bpy.context.view_layer.objects.active=o
    if bev: finish(o,bev,angle)
    return o

def finish(o,amount,angle=.36):
    for p in o.data.polygons: p.use_smooth=True
    if amount:
        mod=o.modifiers.new('Milled edge','BEVEL')
        mod.width=amount
        mod.limit_method='ANGLE'
        mod.angle_limit=angle
        mod.segments=3
        mod.use_clamp_overlap=False
        mod.harden_normals=True
    mod=o.modifiers.new('Machined faces','WEIGHTED_NORMAL')
    mod.keep_sharp=True
    return o

def lathe(name, profile, mat=steel, bev=.012,n=192,cut=0):
    verts=[]
    faces=[]
    width=len(profile)
    end=n+int(bool(cut))
    for i in range(end):
        t=(2*pi-cut)*i/n+cut/2
        verts += [(r*cos(t), r*sin(t), z) for r,z in profile]
        if i<n:
            for j in range(width):
                a,b=i*width,((i+1)%end)*width
                k=(j+1)%width
                faces.append([a+j,b+j,b+k,a+k])
    if cut:
        faces.extend([list(range(width)),list(range(n*width,end*width))[::-1]])
    ob=mesh(name,verts,faces,mat)
    return finish(ob,bev) if bev else ob

def ring(name,ri,ro,z,l,mat=steel,b=.01,cut=0):
    a,d=z-l/2,z+l/2
    return lathe(name,[(ri,a),(ro,a),(ro,d),(ri,d)],mat,b,cut=cut)

def hole(o,r,rad,ang,z=0,length=4):
    bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=r,depth=length,location=(rad*cos(ang),rad*sin(ang),z))
    tool=bpy.context.object
    mod=o.modifiers.new('Bore','BOOLEAN')
    mod.operation='DIFFERENCE'
    mod.object=tool
    mod.solver='EXACT'
    bpy.context.view_layer.objects.active=o
    bpy.ops.object.modifier_apply(modifier=mod.name)
    bpy.data.objects.remove(tool,do_unlink=True)

def gear(z=0,teeth=34,r=2.08,w=.99):
    # Rotated involute flanks sampled at multiple depths along the helical lead.
    m=2*r/teeth
    base=r*cos(radians(20))
    inner=r-1.25*m
    tip=r+m
    def inv(rad):
        v=sqrt(max(0,(rad/base)**2-1))
        return v-atan(v)
    def flank(rad):
        return pi/(2*teeth)+inv(r)-inv(rad)
    profile=[]
    for t in range(teeth):
        mid=2*pi*t/teeth
        profile.append((mid-pi/teeth,inner))
        profile.append((mid-flank(base)-.009,inner))
        profile.extend((mid-flank(a),a) for a in [base+(tip-base)*j/9 for j in range(10)])
        profile.extend((mid+flank(a),a) for a in [tip-(tip-base)*j/9 for j in range(10)])
        profile.append((mid+flank(base)+.009,inner))
    N=len(profile)
    steps=14
    vs=[]; fs=[]
    for i in range(steps+1):
        t=i/steps-.5
        twist=t*w*math.tan(radians(24))/r
        vs.extend((a*cos(u+twist),a*sin(u+twist),z+t*w) for u,a in profile)
    for i in range(steps):
        for j in range(N):
            k=i*N+j
            p=i*N+(j+1)%N
            fs.append([k,p,p+N,k+N])
    fs.extend([list(range(N))[::-1],list(range(steps*N,(steps+1)*N))])
    o=mesh("Helical wheel blank",vs,fs,silver)
    hole(o,1.69,0,0,z,2*w)
    finish(o,.009,.30)
    web=lathe('Spoked web',[(.59,z-.65),(.84,z-.65),(.88,z-.61),(.88,z-.34),(.94,z-.28),
          (1.48,z-.28),(1.54,z-.34),(1.54,z-w/2),(1.694,z-w/2),(1.694,z+w/2),
          (1.54,z+w/2),(1.54,z+.34),(1.48,z+.28),(.94,z+.28),(.88,z+.34),(.88,z+.61),(.84,z+.65),(.59,z+.65)],steel,0)
    for j in range(8):
        hole(web,.206,1.21,j*pi/4,z)
    finish(web,.015)
    for s in [-1,1]:
        for r in [1.605,1.64,1.787]:
            ring("Witness line",r,r+.006,z+s*w/2,.002,gun,.0005)
        ring("Bore relief",.684,.71,z+s*.65,.003,gun,.001)

def bearing(z=0,scale=1,cut=0):
    start=list(sc.objects)
    ring('Inner race',.59,.795,0,.59,silver,.026,cut)
    ring('Outer race',1.211,1.413,0,.59,steel,.026,cut)
    for s in [-1,1]:
        ring('Outer chamfer',1.276,1.29,s*.295,.002,gun,.0006,cut)
        ring('Inner chamfer',.695,.704,s*.295,.002,gun,.0006,cut)
    for j in range(12):
        a=j*pi/6
        bpy.ops.mesh.primitive_uv_sphere_add(segments=56,ring_count=28,radius=.211,location=(1.003*cos(a),1.003*sin(a),0))
        p=bpy.context.object
        p.data.materials.append(ball)
        bpy.ops.object.shade_smooth()
        b=a+pi/12
        bpy.ops.mesh.primitive_cylinder_add(vertices=36,radius=.067,depth=.32,location=(1.003*cos(b),1.003*sin(b),0))
        p=bpy.context.object;p.data.materials.append(gold)
        finish(p,.018)
    ring("Brass cage",.851,1.156,0,.083,gold,.012)
    for o in list(sc.objects):
        if o not in start:
            o.location*=scale
            o.location.z+=z
            o.scale*=scale

def shaft():
    lathe("Stepped alloy shaft",[(.21,-3.38),(.424,-3.38),(.46,-3.34),(.46,-2.95),(.43,-2.95),(.43,-2.86),
        (.46,-2.86),(.46,-2.54),(.59,-2.54),(.59,.74),(.78,.74),(.78,1.17),(.67,1.17),(.67,1.26),
        (.55,1.26),(.55,2.83),(.51,2.9),(.21,2.9)],steel,.012)
    for j in range(17): ring('Ground land',.455,.462,-3.285+.017*j,.006,gun,.001)
    for j in range(4): ring("Shaft groove",.549,.558,2.56+.05*j,.022,gun,.003)
    ring("Bronze thrust collar",.59,.935,-.90,.215,copper,.025)
    ring("Retainer",.46,.632,-2.704,.114,gun,.012,cut=.43)
    ring("Contrast land",.58,.782,1.074,.064,black,.005)

def group():
    root=bpy.data.objects.new('Illustrative assembly',None)
    sc.collection.objects.link(root)
    for ob in list(sc.objects):
        if ob.type=='MESH': ob.parent=root
    root.rotation_euler[1]=pi/2
    return root

def strip(name,pos,power,col,size,wide,target=(0,0,0)):
    bpy.ops.object.light_add(type='AREA',location=pos)
    l=bpy.context.object
    l.name=name; l.data.energy=power; l.data.color=col
    l.data.shape='RECTANGLE';l.data.size=size;l.data.size_y=wide
    l.rotation_euler=(Vector(target)-l.location).to_track_quat('-Z','Y').to_euler()

def setup(camera,width,ratio,axis=(0,0,0)):
    strip('Top softbox',(-3,-1,6.5),840,(1,.987,.955),8,2.6)
    strip('Rim light',(4,3,4),1020,(.77,.87,1),6,1.8)
    strip('White edge',(-7,2,.1),690,(.85,.917,1),1.1,5.8)
    strip('Orange edge',(1,2,-3.4),610,(1,.245,.045),5,.45)
    strip('Fill',(2,-6,-.6),300,(.76,.84,1),6,1.1)
    strip('Amber bounce',(-4,-1,-4.5),170,(1,.37,.14),3,.7)
    bpy.ops.object.camera_add(location=camera)
    cam=bpy.context.object
    cam.rotation_euler=(Vector(axis)-cam.location).to_track_quat('-Z','Y').to_euler()
    sc.camera=cam; cam.data.type='ORTHO';cam.data.ortho_scale=width
    sc.render.resolution_x=1800;sc.render.resolution_y=round(1800/ratio)

def prism(name,outline,length,mat=steel,edge=.018,center=0):
    poly=list(outline)
    area=sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(poly,poly[1:]+poly[:1]))
    if area<0: poly.reverse()
    N=len(poly)
    vs=[(x,y,center+z) for z in [-length/2,length/2] for x,y in poly]
    fs=[list(range(N))[::-1],list(range(N,N*2))]
    fs.extend([i,(i+1)%N,(i+1)%N+N,i+N] for i in range(N))
    return mesh(name,vs,fs,mat,edge)

def profile():
    h,w,t=1.42,1.25,.19
    pts=[(x,y) for x,y in [(-w,h),(w,h),(w,h-t),(.13,h-t),(.13,t-h),(w,t-h),(w,-h),(-w,-h),(-w,t-h),(-.13,t-h),(-.13,h-t),(-w,h-t)]]
    b=prism('Universal beam',pts,4.85,steel,.045)
    b.rotation_euler[2]=-pi/2

def tubes():
    for i in range(7):
        x,y=(0,0) if i==0 else (1.06*cos(i*pi/3),1.06*sin(i*pi/3))
        o=ring('Bright copper tubes',.424,.525,0,4.6+i*.09,copper,.01)
        o.location=(x,y,-.45 if i==0 else (i%3)*.16)
    for pos in [.7,1.0]:
        ring('Bundling strap',1.584,1.618,pos,.12,gun,.008)

def coil():
    ring('Strip roll',.71,1.96,.2,2.82,silver,.012)
    for j in range(76):
        r=.717+j*.0164
        ring('Wound layer',r,r+.004,-1.21,.0025,gun,.00045)
    for j in range(4):
        a=j*pi/2+.8
        o=prism('Transport band',[(.69,-.066),(1.978,-.066),(1.978,.066),(.69,.066)],2.863,gun,.012,.2)
        o.rotation_euler[2]=a

def sink():
    pts=[(-1.69,-1.0),(1.69,-1.0),(1.69,-.64)]
    for j in range(15):
        x=1.61-j*.23
        pts.extend([(x+.07,-.64),(x+.039,1.06),(x-.039,1.06),(x-.07,-.64)])
    pts.append((-1.69,-.64))
    p=prism('Aluminium heat sink',pts,4.8,silver,.012)
    p.rotation_euler[2]=pi/2

def fastener():
    r=.60
    p=prism('Hex head',[(1.1*cos(t*pi/3),1.1*sin(t*pi/3)) for t in range(6)],.78,steel,.075,-1.9)
    ring("Washer",.64,1.30,-1.12,.183,silver,.03)
    ring('Shank',.01,r,-.65,1.74,steel,.013)
    ring('Core',.01,.511,1.28,2.50,gun,.014)
    verts=[];faces=[]
    for j in range(128*13+1):
        a=j*2*pi/128
        for t,q in [(-.065,.505),(-.014,.60),(.014,.60),(.065,.505)]:
            verts.append((q*cos(a),q*sin(a),j*.165/128+.278+t))
        if j:
            for i in range(3):
                k=(j-1)*4+i
                faces.append([k,k+4,k+5,k+1])
    mesh('Helical thread',verts,faces,silver,.006)
    a=prism('Hex nut',[(1.07*cos(t*pi/3+.26),1.07*sin(t*pi/3+.26)) for t in range(6)],.675,steel,0,.775)
    a.location.z=0
    hole(a,.608,0,0,.775)
    finish(a,.047)

def stock():
    for i in range(8):
        y,x=(i%4-1.5)*.875,(i//4-.5)*.88
        mat=[copper,steel,gold,silver,silver,gun,steel,copper][i]
        p=prism('Metal bar',[(x-.44,y-.42),(x+.44,y-.42),(x+.44,y+.42),(x-.44,y+.42)],4.2,mat,.029,((i+i//4)%4)*.28)
        p.rotation_euler[2]=pi

def build(scene):
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.object.delete(use_global=False)
    if scene=='train':
        gear(.05);shaft();bearing(-2.005)
        root=group()
        setup((-9,-11,7.2),7.42,1.46,(-.12,0,.06))
    elif scene=='gear':
        gear()
        group()
        setup((-11,-8.4,7.4),5.48,1.15)
    elif scene=='bearing':
        bearing(scale=1.6)
        group()
        setup((-10,-7,6.7),5.44,1.15)
    elif scene in ('beam','tube','coil','sink','bolt','stock'):
        {'beam':profile,'tube':tubes,'coil':coil,'sink':sink,'bolt':fastener,'stock':stock}[scene]()
        group()
        if scene=='coil': setup((-9.6,-8,6.1),6.32,1.22)
        elif scene=='bolt': setup((8,-11,7),6.03,1.36)
        elif scene=='stock': setup((-10,-9,7.7),7.3,1.27,(.4,0,0))
        elif scene=='tube': setup((-11.6,-10,7.35),7.52,1.31,(-.1,0,0))
        else: setup((-9,-10,7.35),7.42,1.31)
    else: raise ValueError(scene)
    sc.render.filepath=str(out/(scene+'.png'))
    bpy.ops.render.render(write_still=True)

for item in sys.argv[sys.argv.index('--')+1:]:
    build(item)
