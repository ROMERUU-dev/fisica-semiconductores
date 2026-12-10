# FOTON: luz que genera un par electron-hueco
# lambda maxima = hc/Eg, con hc = 1240 eV nm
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

hc=1240.0
tabla=[('Ge',0.67),('Si',1.11),('GaAs',1.43),('SiC',2.86),('InP',1.35),('GaP',2.26),('GaN',3.4)]
print('FOTON  par e-h')
print('1 Tabla apendice III')
print('2 lambda de un Eg')
print('3 Eg de una lambda')
o=num('Opcion? ',1)
if o==1:
  for m,e in tabla:
    print(m+' '+str(e)+'eV '+('%.1f'%(hc/e))+'nm')
elif o==2:
  e=num('Eg eV? ')
  print('lambda max=')
  print(('%.2f'%(hc/e))+' nm')
  print(('%.4f'%(hc/e/1000))+' um')
  print('f='+('%.4g'%(e*1.602e-19/6.626e-34))+' Hz')
else:
  l=num('lambda nm? ')
  print('E='+('%.4f'%(hc/l))+' eV')
print('Fin')
