# DIODO: diodo p-n de Si a 300 K (Streetman cap. 5)
# 1 = diseno inverso: de I, V y el reparto de I0 a Na y Nd
# 2 = al derecho: de Na y Nd a I0, I, V0, W y Cj
from math import exp, log, sqrt
q=1.6e-19
ni=1.5e10
VT=0.0259
ep=11.8*8.85e-14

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

def alto():
  input('[EXE] sigue')

def union(Na,Nd,A,V):
  V0=VT*log(Na*Nd/(ni*ni))
  W0=sqrt(2*ep*V0/q*(1/Na+1/Nd))
  xn=W0*Na/(Na+Nd)
  xp=W0*Nd/(Na+Nd)
  print('-- Union 1/2 --')
  ver('V0',V0,' V')
  ver('W0',W0,' cm')
  ver('xn0',xn,' cm')
  ver('xp0',xp,' cm')
  ver('E0',q*Nd*xn/ep,' V/cm')
  alto()
  print('-- Union 2/2 --')
  ver('Cj',ep*A/W0,' F')
  if V<V0:
    ver('W(V)',sqrt(2*ep*(V0-V)/q*(1/Na+1/Nd)),' cm')
  else:
    print('V>=V0: sin W(V)')
  alto()

def niveles(Na,Nd,mn,mp):
  print('-- Fermi y rho --')
  ver('EF-Ei n',VT*log(Nd/ni),' eV')
  ver('Ei-EF p',VT*log(Na/ni),' eV')
  ver('rho n',1/(q*Nd*mn),' Ohm cm')
  ver('rho p',1/(q*Na*mp),' Ohm cm')
  alto()

def czo(N,kd,pa,kg):
  CL=N/kd
  vol=kg*1000/2.33
  at=CL*vol
  ver('CL',CL,' cm-3')
  ver('Vol',vol,' cm3')
  ver('Atomos',at)
  ver('masa',at*pa/6.022e23,' g')
  alto()

def inverso():
  print('Diseno inverso')
  A=num('A cm2 (0.005)? ',0.005)
  I=num('I A (2e-3)? ',2e-3)
  V=num('V V (0.6)? ',0.6)
  fp=num('% huecos (80)? ',80)/100
  tn=num('tn s (1e-6)? ',1e-6)
  tp=num('tp s (5e-6)? ',5e-6)
  mn=num('mun (1350)? ',1350)
  mp=num('mup (480)? ',480)
  Im=num('I0max (2.5e-13)? ',2.5e-13)
  K=q*A
  ex=exp(V/VT)-1
  I0=I/ex
  I0p=fp*I0
  I0n=(1-fp)*I0
  print('-- Corrientes --')
  ver('e^(V/VT)-1',ex)
  ver('I0',I0,' A')
  print('I0<=max' if I0<=Im else 'I0 > max!')
  ver('I0p',I0p,' A')
  ver('I0n',I0n,' A')
  alto()
  Dp=VT*mp
  Lp=sqrt(Dp*tp)
  pn=I0p*Lp/(K*Dp)
  Nd=ni*ni/pn
  print('-- Lado n --')
  ver('Dp',Dp,' cm2/s')
  ver('Lp',Lp,' cm')
  ver('pn',pn,' cm-3')
  ver('Nd',Nd,' cm-3')
  alto()
  Dn=VT*mn
  Ln=sqrt(Dn*tn)
  np=I0n*Ln/(K*Dn)
  Na=ni*ni/np
  print('-- Lado p --')
  ver('Dn',Dn,' cm2/s')
  ver('Ln',Ln,' cm')
  ver('np',np,' cm-3')
  ver('Na',Na,' cm-3')
  alto()
  union(Na,Nd,A,V)
  dp=pn*ex
  dn=np*ex
  print('-- Inyeccion 1/2 --')
  ver('Ip(V)',fp*I,' A')
  ver('In(V)',(1-fp)*I,' A')
  ver('dp',dp,' cm-3')
  ver('dn',dn,' cm-3')
  alto()
  print('-- Inyeccion 2/2 --')
  ver('dp/Nd',dp/Nd)
  ver('dn/Na',dn/Na)
  ver('Qp',tp*fp*I,' C')
  ver('Qn',tn*(1-fp)*I,' C')
  alto()
  niveles(Na,Nd,mn,mp)
  print('-- Czochralski Nd --')
  kd=num('kd (0.3 As)? ',0.3)
  pa=num('g/mol (74.92)? ',74.92)
  kg=num('kg Si (1)? ',1)
  czo(Nd,kd,pa,kg)
  print('-- Czochralski Na --')
  kd=num('kd (0.8 B)? ',0.8)
  pa=num('g/mol (10.81)? ',10.81)
  kg=num('kg Si (1)? ',1)
  czo(Na,kd,pa,kg)
  print('Fin')

def directo():
  print('Al derecho')
  Na=num('Na cm-3? ')
  Nd=num('Nd cm-3? ')
  A=num('A cm2 (0.005)? ',0.005)
  V=num('V V (0.6)? ',0.6)
  tn=num('tn s (1e-6)? ',1e-6)
  tp=num('tp s (5e-6)? ',5e-6)
  mn=num('mun (1350)? ',1350)
  mp=num('mup (480)? ',480)
  K=q*A
  pn=ni*ni/Nd
  np=ni*ni/Na
  Dp=VT*mp
  Dn=VT*mn
  Lp=sqrt(Dp*tp)
  Ln=sqrt(Dn*tn)
  I0p=K*Dp*pn/Lp
  I0n=K*Dn*np/Ln
  I0=I0p+I0n
  ex=exp(V/VT)-1
  print('-- Minoritarios --')
  ver('pn',pn,' cm-3')
  ver('np',np,' cm-3')
  ver('Dp',Dp,' cm2/s')
  ver('Dn',Dn,' cm2/s')
  alto()
  print('-- Corrientes 1/2 --')
  ver('Lp',Lp,' cm')
  ver('Ln',Ln,' cm')
  ver('I0p',I0p,' A')
  ver('I0n',I0n,' A')
  ver('I0',I0,' A')
  alto()
  print('-- Corrientes 2/2 --')
  ver('% huecos',100*I0p/I0)
  ver('I(V)',I0*ex,' A')
  alto()
  union(Na,Nd,A,V)
  niveles(Na,Nd,mn,mp)
  print('Fin')

print('DIODO  Si 300 K')
print('1 Diseno inverso')
print('2 Al derecho')
if num('Opcion? ',1)==2:
  directo()
else:
  inverso()
