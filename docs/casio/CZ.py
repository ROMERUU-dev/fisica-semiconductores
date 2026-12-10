# CZ: dopaje en el crecimiento Czochralski
# Cs = kd*CL (ec. 1-6). El dopaje pedido es el del
# solido; el liquido necesita CL = Cs/kd.
def num(p,d=None):
  while True:
    s=input(p).strip()
    if s=='' and d is not None:
      return d
    try:
      return float(s)
    except:
      try:
        return float(eval(s.replace('^','**')))
      except:
        print('No entendi')

def ver(t,x,u=''):
  print(t+'='+('%.4g'%x)+u)

NA=6.022e23
tab={1:('B',0.8,10.81),2:('P',0.35,30.97),3:('As',0.3,74.92),4:('Sb',0.023,121.76)}
print('CZ  Czochralski')
print('1 Gramos para un dopaje')
print('2 Dopaje con unos gramos')
o=int(num('Opcion? ',1))
print('1 B   2 P   3 As')
print('4 Sb  5 otro')
d=int(num('Dopante (1)? ',1))
if d in tab:
  el,kd,pa=tab[d]
else:
  el='X'
  kd=num('kd? ')
  pa=num('g/mol? ')
print(el+' kd='+str(kd)+' '+str(pa)+' g/mol')
kg=num('kg Si (1)? ',1)
rho=num('g/cm3 Si (2.33)? ',2.33)
vol=kg*1000/rho
if o==2:
  m=num('gramos? ')
  at=m*NA/pa
  CL=at/vol
  ver('Atomos',at)
  ver('Vol',vol,' cm3')
  ver('CL',CL,' cm-3')
  ver('Cs',kd*CL,' cm-3')
else:
  Cs=num('Dopaje Cs cm-3? ')
  CL=Cs/kd
  at=CL*vol
  ver('CL',CL,' cm-3')
  ver('Vol',vol,' cm3')
  ver('Atomos',at)
  ver('masa',at*pa/NA,' g')
  ver('masa',at*pa/NA*1000,' mg')
print('Fin')
