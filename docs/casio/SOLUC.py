# SOLUC: solucionario de Fisica de Semiconductores
# Ancho y alto de pagina; si caben mas, subelos.
W=21
H=6

T={}
T[1]="""CONSTANTES (Si, 300 K)
q = 1.6e-19 C
ni = 1.5e10 cm-3, ni^2 = 2.25e20
kT/q = VT = 0.0259 V
eps = 11.8*8.85e-14 = 1.044e-12 F/cm
mun = 1350, mup = 480 cm2/Vs (apendice III)
Dn = 34.97, Dp = 12.43 cm2/s
qA (A=0.05) = 8e-21
Densidad Si = 2.33 g/cm3
NA = 6.022e23
hc = 1240 eV nm
Eg: Ge 0.67, Si 1.11, GaAs 1.43, SiC 2.86 eV
g/mol: B 10.81, P 30.97, As 74.92, Sb 121.76
Unidades: tau en s, L en cm, 1 um = 1e-4 cm, 1 pA = 1e-12 A."""

T[2]="""DIODO DEL EXAMEN
Datos: Si 300 K, A = 5e-2 cm2 (0.05), I = 2 mA a V = 0.6 V, I0max = 0.25 pA, Ip 80 %, In 20 %, tn = 1 us, tp = 5 us, mun = 1350, mup = 480.
Programa: DIODO, opcion 1, todo con EXE.
Ec. 5-36: I = qA(Dp pn/Lp + Dn np/Ln)(e^(V/VT)-1) = I0(e^(V/VT)-1)
1) e^(0.6/0.0259)-1 = 1.151e10
I0 = I/(e^(V/VT)-1) = 2e-3/1.151e10 = 1.738e-13 A
Cumple: 1.738e-13 <= 2.5e-13
2) I0p = 0.8*I0 = 1.391e-13 A
I0n = 0.2*I0 = 3.477e-14 A
3) Dp = VT*mup = 0.0259*480 = 12.43 cm2/s
Dn = VT*mun = 0.0259*1350 = 34.97 cm2/s
4) Lp = sqrt(Dp*tp) = sqrt(12.43*5e-6) = 7.884e-3 cm = 78.8 um
Ln = sqrt(Dn*tn) = sqrt(34.97*1e-6) = 5.913e-3 cm = 59.1 um
5) pn = I0p*Lp/(qA*Dp) = 1.391e-13*7.884e-3/(8e-21*12.43) = 1.102e4 cm-3
OJO: aqui va Dp, no Dn.
6) Nd = ni^2/pn = 2.25e20/1.102e4 = 2.04e16 cm-3
7) np = I0n*Ln/(qA*Dn) = 3.477e-14*5.913e-3/(8e-21*34.97) = 735 cm-3
8) Na = ni^2/np = 2.25e20/735 = 3.06e17 cm-3
Atajo: Nd = qA ni^2 Dp/(Lp I0p), Na = qA ni^2 Dn/(Ln I0n). Con I0p e I0n, no con I0 completo.
9) V0 = VT ln(Na Nd/ni^2) = 0.0259 ln(3.06e17*2.04e16/2.25e20) = 0.802 V
10) W0 = sqrt(2 eps V0/q (1/Na+1/Nd)) = 2.34e-5 cm = 0.234 um
11) xn0 = W Na/(Na+Nd) = 0.219 um
xp0 = W Nd/(Na+Nd) = 0.015 um
12) E0 = q Nd xn0/eps = 6.9e4 V/cm
13) Cj = eps A/W0 = 1.044e-12*0.05/2.34e-5 = 2.23e-9 F = 2233 pF
14) W(0.6 V) = sqrt(2 eps (V0-0.6)/q (1/Na+1/Nd)) = 1.17e-5 cm = 0.117 um
15) A 0.6 V: Ip = 0.8*2 mA = 1.6 mA, In = 0.4 mA
dp = pn(e^(V/VT)-1) = 1.27e14 cm-3 = 0.6 % de Nd: inyeccion baja, el modelo vale.
dn = np(e^(V/VT)-1) = 8.46e12 = 0.003 % de Na.
16) Qp = tp*Ip = 5e-6*1.6e-3 = 8.0e-9 C
Qn = tn*In = 1e-6*4e-4 = 4.0e-10 C
17) EF-Ei (n) = VT ln(Nd/ni) = 0.366 eV
Ei-EF (p) = VT ln(Na/ni) = 0.436 eV
18) rho n = 1/(q Nd mun) = 0.227 ohm cm
rho p = 1/(q Na mup) = 0.0425 ohm cm
Czochralski con P y B: menu 3."""

T[3]="""CZOCHRALSKI DEL DIODO
Boro para el lado p (Na) y fosforo para el lado n (Nd), en 1 kg de Si.
Programa: DIODO lo saca al final, o CZ.
kd = Cs/CL (ec. 1-6). Cs = dopaje del solido; el fundido lleva CL = Cs/kd.
Vol = 1000 g/2.33 g/cm3 = 429.2 cm3
FOSFORO para Nd (kd 0.35, 30.97 g/mol):
1) CL = Nd/kd = 2.04e16/0.35 = 5.83e16 cm-3
2) N = CL*Vol = 5.83e16*429.2 = 2.50e19 atomos
3) m = N*30.97/6.022e23 = 1.29e-3 g = 1.29 mg de P
BORO para Na (kd 0.8, 10.81 g/mol):
1) CL = Na/kd = 3.06e17/0.8 = 3.83e17 cm-3
2) N = CL*Vol = 3.83e17*429.2 = 1.64e20 atomos
3) m = N*10.81/6.022e23 = 2.95e-3 g = 2.95 mg de B
Si piden As (kd 0.3, 74.92 g/mol) para el mismo Nd: m = 3.63e-3 g.
En la practica solo el sustrato sale del lingote; el otro lado se hace despues por difusion o implantacion."""

T[4]="""SI ERA AL REVES
Con A = 0.05 cm2, mun 1350 y mup 480: Dp = 12.43 y Dn = 34.97 siempre. V0 = 0.802 V en los cuatro casos.
Huecos 80, tn 1, tp 5:
Nd = 2.04e16, Na = 3.06e17, Lp = 78.8 um, Ln = 59.1 um, W0 = 0.234 um, Cj = 2233 pF, m P = 1.29e-3 g, m B = 2.95e-3 g
Huecos 80, tn 5, tp 1:
Nd = 4.56e16, Na = 1.37e17, Lp = 35.3 um, Ln = 132 um, W0 = 0.175 um, Cj = 2986 pF, m P = 2.88e-3 g, m B = 1.32e-3 g
Huecos 20, tn 1, tp 5:
Nd = 8.16e16, Na = 7.65e16, Lp = 78.8 um, Ln = 59.1 um, W0 = 0.163 um, Cj = 3208 pF, m P = 5.15e-3 g, m B = 7.37e-4 g
Huecos 20, tn 5, tp 1:
Nd = 1.83e17, Na = 3.42e16, Lp = 35.3 um, Ln = 132 um, W0 = 0.191 um, Cj = 2740 pF, m P = 1.15e-2 g, m B = 3.30e-4 g
El profe dio Na del orden de 1e17 y Nd de 1e16: solo cuadran los dos casos de huecos 80.
Si el enunciado no lo aclara, escribe cual supusiste y resuelvelo con DIODO."""

T[5]="""DIODO AL DERECHO
Te dan Na y Nd. Programa: DIODO, opcion 2.
pn = ni^2/Nd, np = ni^2/Na
Dp = VT mup, Dn = VT mun
Lp = sqrt(Dp tp), Ln = sqrt(Dn tn)
I0p = qA Dp pn/Lp
I0n = qA Dn np/Ln
I0 = I0p + I0n
I = I0(e^(V/VT)-1)
En inversa (V = -Vr grande): I = -I0 (ec. 5-37b).
V0, W, xn0, xp0, E0 y Cj como en el menu 2, pasos 9 a 14."""

T[6]="""LUZ QUE GENERA UN PAR e-h
El foton necesita E >= Eg.
lambda max = hc/Eg = 1240/Eg nm
Programa: FOTON, opcion 1.
GaAs: 1240/1.43 = 867 nm
Si: 1240/1.11 = 1117 nm
SiC: 1240/2.86 = 434 nm
Ge: 1240/0.67 = 1851 nm
Es la lambda MAXIMA: cualquier luz mas corta tambien genera pares.
Si, Ge y SiC son de gap indirecto: cerca del limite absorben poco, pero el umbral sigue siendo Eg.
Al reves: E = 1240/lambda(nm) eV. f = E/h."""

T[7]="""CZOCHRALSKI EJEMPLO 1-4
As (kd = 0.3) en 1 kg de Si para Cs = 1e15 cm-3.
Programa: CZ, opcion 1.
CL = Cs/kd = 1e15/0.3 = 3.33e15 cm-3
Vol = 1000/2.33 = 429.2 cm3
N = 3.33e15*429.2 = 1.43e18 atomos
m = 1.43e18*74.92/6.022e23 = 1.78e-4 g (libro: 1.8e-4 g)
Se ignora el peso y volumen del As en el fundido."""

T[8]="""TECLAS A MANO
MENU, Run-Matrix. SHIFT MENU, Display, Sci 4.
-> es la tecla de guardar; luego ALPHA y la letra; EXE. Toda letra se teclea con ALPHA.
e^x = SHIFT ln. raiz = SHIFT x2. 1e-19 = 1 x10^x (-) 19.
Usa x y parentesis siempre: Casio multiplica implicito antes que dividir.
1.6x10^-19 x 0.05 -> K   (qA)
SHIFT ln (0.6/0.0259) - 1 -> E
2x10^-3 / E -> I   (I0)
0.8 x I -> P   (I0p)
0.2 x I -> Q   (I0n)
0.0259 x 480 -> D   (Dp)
raiz(D x 5x10^-6) -> L   (Lp)
(P x L)/(K x D) -> X   (pn)
2.25x10^20 / X -> N   (Nd)
0.0259 x 1350 -> F   (Dn)
raiz(F x 1x10^-6) -> G   (Ln)
(Q x G)/(K x F) -> Y   (np)
2.25x10^20 / Y -> M   (Na)
0.0259 x ln(M x N / 2.25x10^20) -> V   (V0)
11.8 x 8.85x10^-14 -> Z   (eps)
raiz(2 x Z x V / 1.6x10^-19 x (1/M + 1/N)) -> W   (W0)
Z x 0.05 / W   (Cj)
N/0.35 x 1000/2.33 x 30.97/6.022x10^23   (g de P)
M/0.8 x 1000/2.33 x 10.81/6.022x10^23   (g de B)
Letras con ALPHA: A-F en X,T log ln sin cos tan. G-L en a b/c, F<>D, (, ), coma, ->. M N O en 7 8 9. P Q R S T en 4 5 6 x /. U V W X Y en 1 2 3 + -. Z en 0."""

T[9]="""TRAMPAS Y EXTRAS
1) Nd = qA ni^2 Dp/(Lp I0) con I0 completo solo vale en p+n. Aqui va I0p (80 %).
2) pn = Ip Lp/(qA Dp (e^(V/VT)-1)): va Dp, no Dn.
3) 5-33 y 5-34 con Ip = 1.6 mA e In = 0.4 mA dan lo mismo que la 5-36 con I0p e I0n.
4) lambda = hc/Eg, no hc/lambda.
5) Cs es el dopaje del solido; el fundido lleva CL = Cs/kd.
6) tau en s y L en cm; W sale en cm (x1e4 = um).
SI PREGUNTAN MAS:
Cap. de difusion: Cs = tp Ip/VT + tn In/VT = 3.09e-7 + 1.54e-8 = 3.24e-7 F
Conductancia: G = I/VT = 2e-3/0.0259 = 0.0772 S (r = 12.95 ohm)
Cj en inversa: misma W con V0 + Vr.
Ruptura y efecto Zener: cap. 5.4."""

def wrap(t):
  out=[]
  for par in t.split('\n'):
    lin=''
    for p in par.split(' '):
      if lin=='':
        lin=p
      elif len(lin)+1+len(p)<=W:
        lin=lin+' '+p
      else:
        out.append(lin)
        lin=p
      while len(lin)>W:
        out.append(lin[:W])
        lin=lin[W:]
    out.append(lin)
  return out

def ver(k):
  L=wrap(T[k])
  i=0
  while i<len(L):
    for l in L[i:i+H]:
      print(l)
    i=i+H
    if i<len(L):
      s=input('EXE sigue 0 menu')
      if s.strip()=='0':
        return
  input('Fin. EXE menu')

while True:
  print('SOLUCIONARIO')
  print('1Const 2Diodo 3Cz')
  print('4Reves 5Derecho 6Luz')
  print('7Cz1-4 8Teclas 9Mas')
  s=input('Tema (0 sale)? ').strip()
  if s=='0' or s=='':
    break
  try:
    k=int(s)
  except:
    k=0
  if k in T:
    ver(k)
