(function () {
  const R = String.raw;
  registrarSeccion({
    id: 's08',
    num: 8,
    titulo: 'Difusión y ecuación de continuidad',
    unidad: 'Unidad 4 · Portadores en exceso',
    libro: 'Streetman & Banerjee, 7ª ed., §4.4',
    minutos: 40,
    objetivos: [
      'Escribir las corrientes de difusión y de deriva de electrones y huecos con el signo correcto.',
      'Usar la relación de Einstein D/µ = kT/q y explicar por qué un dopaje no uniforme crea un campo interno con EF plano.',
      'Plantear la ecuación de continuidad y resolver la inyección estable: δp(x) = Δp·e^(−x/Lp).',
      'Calcular Lp, la corriente de difusión y la carga almacenada (Ejemplo 4-4).',
      'Obtener µp y Dp de un experimento de Haynes-Shockley (Ejemplo 4-5).'
    ],
    lectura: R`
<p>En la sección anterior el exceso de portadores era uniforme. Casi nunca es así: la luz entra por una cara, una unión inyecta portadores por un lado. Cuando la concentración cambia con la posición aparece el segundo mecanismo de corriente del curso, la <b>difusión</b>. Junto con la deriva (arrastre), explica toda la conducción en un semiconductor.</p>

<h3>1. Difusión: movimiento al azar con un resultado neto</h3>
<p>Cada portador se mueve al azar por su energía térmica y choca con la red y con las impurezas. Si en un punto hay más portadores que en el vecino, por puro conteo pasan más de la zona llena a la vacía que al revés, como el olor de un perfume que se reparte por un cuarto cerrado. <mark>La difusión es el flujo neto de portadores de donde hay más concentración a donde hay menos, causado por su movimiento térmico al azar y sin necesidad de campo eléctrico</mark>. Sigue mientras exista un gradiente.</p>
<div class="formula">\[ \phi_n = -D_n\frac{dn}{dx}, \qquad \phi_p = -D_p\frac{dp}{dx} \]<p>φ es el flujo de partículas (cm⁻²·s⁻¹) y D el coeficiente de difusión (cm²/s). El signo menos indica que el flujo va hacia donde baja la concentración.</p></div>
<p>Para pasar de flujo a corriente se multiplica por la carga de cada portador. El electrón tiene carga −q, así que su signo se invierte:</p>
<div class="formula">\[ J_n(\text{dif}) = +qD_n\frac{dn}{dx}, \qquad J_p(\text{dif}) = -qD_p\frac{dp}{dx} \]</div>
<p><mark>En un mismo gradiente, electrones y huecos se difunden en el mismo sentido, pero sus corrientes de difusión van en sentidos opuestos</mark>.</p>
<div class="trampa"><b>Trampa de examen.</b> «La corriente de difusión de electrones va de la zona de mayor a la de menor concentración de electrones.» Falso: los <i>electrones</i> van de mayor a menor concentración, pero su <i>corriente</i> va al revés por tener carga negativa.</div>

<h3>2. Deriva más difusión</h3>
<p>Si hay campo y gradiente a la vez, cada corriente tiene dos términos:</p>
<div class="formula">\[ J_n = q\mu_n n\,\mathcal{E} + qD_n\frac{dn}{dx}, \qquad J_p = q\mu_p p\,\mathcal{E} - qD_p\frac{dp}{dx} \]<p>El primer término es la deriva (proporcional a la concentración) y el segundo la difusión (proporcional al gradiente). La corriente total es J = Jn + Jp.</p></div>
<p>Fíjate en un detalle: como la deriva es proporcional a n o a p, los minoritarios casi no aportan corriente de deriva. Pero la difusión depende del <i>gradiente</i>, no de cuántos hay. <mark>Los minoritarios pueden llevar una corriente de difusión tan grande como la de los mayoritarios</mark>, y eso es justo lo que pasa en un diodo.</p>
<p>Un campo eléctrico inclina las bandas. Como el diagrama muestra la energía de los electrones, ellos «ruedan cuesta abajo» y los huecos «flotan cuesta arriba». El campo apunta cuesta arriba en el diagrama:</p>
<div class="formula">\[ \mathcal{E}(x) = \frac{1}{q}\frac{dE_i}{dx} \]</div>

<h3>3. Relación de Einstein</h3>
<p>En equilibrio no hay corriente neta. Si existe un gradiente de portadores, por ejemplo por un dopaje no uniforme, la difusión tiene que estar cancelada por una deriva en sentido contrario, y para eso hace falta un campo interno. Al pedir J = 0 con EF plano resulta que difusión y movilidad no son independientes:</p>
<div class="formula">\[ \frac{D}{\mu} = \frac{kT}{q} \approx 0.0259\ \text{V a 300 K} \]<p>Vale igual para electrones y para huecos: si conoces µ, tienes D, y al revés. Las dos salen de los mismos choques con la red.</p></div>
<table>
<tr><th>300 K, intrínseco</th><th>Dn (cm²/s)</th><th>Dp (cm²/s)</th><th>µn (cm²/V·s)</th><th>µp (cm²/V·s)</th></tr>
<tr><td>Ge</td><td>100</td><td>50</td><td>3900</td><td>1900</td></tr>
<tr><td>Si</td><td>35</td><td>12.5</td><td>1350</td><td>480</td></tr>
<tr><td>GaAs</td><td>220</td><td>10</td><td>8500</td><td>400</td></tr>
</table>
<p><mark>Un dopaje no uniforme crea un campo eléctrico interno en equilibrio, pero el nivel de Fermi sigue plano</mark>: lo que se inclina son las bandas (Ec, Ei y Ev).</p>
<div class="trampa"><b>Trampa de examen.</b> «En equilibrio, si el dopaje no es uniforme, el nivel de Fermi tiene pendiente.» Falso: EF es constante en equilibrio. La pendiente está en Ei, y esa pendiente es el campo interno.</div>

<h3>4. Ecuación de continuidad</h3>
<p>Es un balance de portadores. En un pedacito de material, lo que aumenta el exceso de huecos por unidad de tiempo es lo que entra por corriente, menos lo que sale, menos lo que se recombina:</p>
<div class="formula">\[ \frac{\partial\,\delta p}{\partial t} = -\frac{1}{q}\frac{\partial J_p}{\partial x} - \frac{\delta p}{\tau_p} \]<p>Para electrones el término de la corriente lleva signo +, por su carga negativa.</p></div>
<p>Si la corriente es sólo de difusión se obtiene la ecuación de difusión. En estado estable (∂/∂t = 0) queda:</p>
<div class="formula">\[ \frac{d^2\,\delta p}{dx^2} = \frac{\delta p}{L_p^2}, \qquad L_p = \sqrt{D_p\,\tau_p} \]</div>

<h3>5. Inyección estable y longitud de difusión</h3>
<p>Si en x = 0 se mantiene un exceso fijo Δp (con luz en una cara o con una unión), en una barra larga la solución que no crece al infinito es:</p>
<div class="formula">\[ \delta p(x) = \Delta p\,e^{-x/L_p} \]</div>
@@FIG08A@@
<p><mark>La longitud de difusión Lp = √(Dp·τp) es la distancia promedio que avanza un hueco en exceso antes de recombinarse</mark>. En x = Lp todavía queda 1/e ≈ 37 % del exceso. La corriente de huecos en cada punto y la carga total almacenada valen:</p>
<div class="formula">\[ I_p(x) = qA\,\frac{D_p}{L_p}\,\Delta p\,e^{-x/L_p}, \qquad Q_p = qA\,\Delta p\,L_p \]</div>
<p>En el Ejemplo 4-4 (Si tipo p con Na = 10¹⁷ cm⁻³, Δp = 5×10¹⁶ cm⁻³, A = 0.5 cm², µp = 500 cm²/V·s y τp = 10⁻¹⁰ s) salen Dp = 12.95 cm²/s y Lp = 0.36 µm. A 1000 Å de la inyección, Ec − Fp = 0.965 eV, Ip = 1.09×10³ A y la carga almacenada es Qp = 1.44×10⁻⁷ C.</p>
<div class="trampa"><b>Trampa de examen.</b> «A una distancia Lp del punto de inyección ya se recombinaron todos los portadores en exceso.» Falso: todavía queda el 37 %. Lp es una distancia promedio, no un alcance máximo.</div>

<h3>6. Experimento de Haynes-Shockley</h3>
<p>Mide por separado la movilidad y el coeficiente de difusión de los <b>minoritarios</b>. En una barra tipo n con un campo ℰ se inyecta un pulso de huecos en una sonda. El pulso deriva hacia otra sonda, a una distancia L, mientras se ensancha por difusión y se achica por recombinación.</p>
@@FIG08B@@
<div class="formula">\[ \mu_p = \frac{v_d}{\mathcal{E}} = \frac{L/t_d}{\mathcal{E}}, \qquad D_p = \frac{(\Delta x)^2}{16\,t_d} = \frac{(\Delta t\,L)^2}{16\,t_d^{\,3}} \]<p>td es el tiempo en que llega el pico, Δt el ancho del pulso en el osciloscopio (medido a 1/e del pico) y Δx = vd·Δt.</p></div>
<p><mark>En Haynes-Shockley el tiempo de llegada da la movilidad y el ensanchamiento del pulso da el coeficiente de difusión</mark>. En el Ejemplo 4-5 (Ge, barra de 1 cm con 2 V, sondas a 0.95 cm, td = 0.25 ms y Δt = 117 µs) salen µp = 1900 cm²/V·s y Dp = 49.4 cm²/s. Su cociente es 0.026 ≈ kT/q, lo que comprueba la relación de Einstein. Ojo: el campo se calcula con el largo de la barra (2 V / 1 cm) y la distancia de deriva es la de las sondas (0.95 cm).</p>
<div class="clave"><b>Idea clave.</b> Deriva y difusión son los dos mecanismos de corriente. La deriva la mueve el campo y crece con la concentración; la difusión la mueve el gradiente. Einstein las amarra (D/µ = kT/q), la recombinación limita hasta dónde llegan los portadores (Lp) y la ecuación de continuidad junta todo.</div>

<h3>7. Gradientes en los niveles cuasi-Fermi</h3>
<p>Si se juntan deriva y difusión con la definición de Fn, el campo se cancela y queda una especie de ley de Ohm generalizada:</p>
<div class="formula">\[ J_n = \mu_n\,n\,\frac{dF_n}{dx}, \qquad J_p = \mu_p\,p\,\frac{dF_p}{dx} \]</div>
<p><mark>Cualquier corriente, sea de deriva, de difusión o de ambas, implica un gradiente en el cuasi-Fermi correspondiente; sin corriente, el cuasi-Fermi es plano</mark>. Es como la presión del agua: fluye de alta a baja presión hasta que se iguala. Por eso a los cuasi-Fermi también se les llama potenciales electroquímicos.</p>
`,
    actividades: [
      {
        tipo: 'tarjetas',
        titulo: 'Conceptos de difusión',
        tarjetas: [
          { frente: '¿Qué es la difusión?', reverso: R`El flujo neto de portadores de mayor a menor concentración por su movimiento térmico al azar. No necesita campo eléctrico.` },
          { frente: 'Corrientes de difusión (con signo)', reverso: R`Jn = +qDn·dn/dx y Jp = −qDp·dp/dx. Los dos portadores se difunden igual, pero sus corrientes van en sentidos opuestos.` },
          { frente: 'Relación de Einstein', reverso: R`D/µ = kT/q ≈ 0.0259 V a 300 K. Vale para electrones y huecos.` },
          { frente: '¿Por qué un dopaje no uniforme crea un campo?', reverso: R`Los portadores se difunden hacia donde hay menos dopaje y dejan iones descubiertos. Aparece un campo cuya deriva cancela la difusión: J = 0 y EF plano; se inclinan las bandas.` },
          { frente: 'Ecuación de continuidad', reverso: R`∂δp/∂t = −(1/q)·∂Jp/∂x − δp/τp: lo que entra menos lo que sale, menos lo que se recombina.` },
          { frente: 'Longitud de difusión', reverso: R`Lp = √(Dp·τp): distancia promedio que avanza un portador en exceso antes de recombinarse. Con inyección fija, δp(x) = Δp·e^(−x/Lp).` },
          { frente: '¿Qué mide Haynes-Shockley?', reverso: R`La movilidad (por el tiempo de llegada del pulso) y el coeficiente de difusión (por su ensanchamiento) de los minoritarios.` },
          { frente: 'Corriente y cuasi-Fermi', reverso: R`Jn = µn·n·dFn/dx. Si hay corriente, el cuasi-Fermi tiene pendiente; si no hay corriente, es plano.` }
        ]
      },
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: inyección de huecos (Ejemplo 4-4)',
        enunciado: R`En una barra de Si tipo p muy larga, con A = 0.5 cm² y Na = 10¹⁷ cm⁻³, se inyectan huecos de modo que el exceso en estado estable es 5×10¹⁶ cm⁻³ en x = 0. Con µp = 500 cm²/V·s y τp = 10⁻¹⁰ s, calcula en x = 1000 Å la separación Ec − Fp, la corriente de huecos y la carga de huecos almacenada.`,
        pasos: [
          R`<b>Einstein.</b> Dp = (kT/q)·µp = 0.0259 × 500 = 12.95 cm²/s.`,
          R`<b>Longitud de difusión.</b> \( L_p = \sqrt{D_p\tau_p} = \sqrt{12.95\times10^{-10}} = 3.6\times10^{-5}\ \text{cm} = 0.36\ \mu\text{m} \).`,
          R`<b>Huecos en x = 1000 Å = 10⁻⁵ cm.</b> p = p₀ + Δp·e^(−x/Lp) = 10¹⁷ + 5×10¹⁶·e^(−0.278) = 1.379×10¹⁷ cm⁻³.`,
          R`<b>Cuasi-Fermi.</b> Ei − Fp = 0.0259·ln(1.379×10¹⁷ / 1.5×10¹⁰) = 0.415 eV. Con Ei a mitad de la banda (Eg = 1.1 eV): Ec − Fp = 0.55 + 0.415 = 0.965 eV.`,
          R`<b>Corriente.</b> \( I_p = qA\frac{D_p}{L_p}\Delta p\,e^{-x/L_p} = (1.6\times10^{-19})(0.5)\frac{12.95}{3.6\times10^{-5}}(5\times10^{16})e^{-0.278} = 1.09\times10^{3}\ \text{A} \).`,
          R`<b>Carga almacenada.</b> Qp = qA·Δp·Lp = (1.6×10⁻¹⁹)(0.5)(5×10¹⁶)(3.6×10⁻⁵) = 1.44×10⁻⁷ C.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: longitud de difusión en Si',
        enunciado: R`En una muestra de Si tipo n los huecos tienen µp = 480 cm²/V·s y τp = 1 µs. ¿Cuánto vale la longitud de difusión Lp en µm? (300 K)`,
        respuesta: 35.26,
        tolerancia: 0.03,
        unidades: 'µm',
        pasos: [
          R`Einstein: Dp = 0.0259 × 480 = 12.43 cm²/s.`,
          R`\( L_p = \sqrt{D_p\tau_p} = \sqrt{12.43 \times 10^{-6}} = 3.53\times10^{-3}\ \text{cm} \)`,
          R`Pasa a µm (1 cm = 10⁴ µm): Lp = 35.3 µm.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: movilidad por Haynes-Shockley',
        enunciado: R`Una barra de Ge tipo n mide 1 cm y tiene 2 V aplicados entre sus extremos. Las sondas de inyección y de detección están separadas 0.8 cm, y el pico del pulso llega td = 0.21 ms después de inyectarlo. ¿Cuánto vale µp en cm²/V·s?`,
        respuesta: 1904.8,
        tolerancia: 0.03,
        unidades: 'cm²/V·s',
        pasos: [
          R`Campo: ℰ = 2 V / 1 cm = 2 V/cm (con el largo de la barra).`,
          R`Velocidad de deriva: vd = 0.8 cm / 0.21×10⁻³ s = 3810 cm/s (con la distancia entre sondas).`,
          R`µp = vd/ℰ = 3810/2 = 1905 cm²/V·s.`
        ]
      },
      {
        tipo: 'dibujo',
        titulo: 'Dibuja en la pizarra: inyección de huecos en Si tipo n',
        enunciado: R`En una barra larga de Si tipo n (Nd = 10¹⁶ cm⁻³) se inyectan huecos en x = 0 con bajo nivel de inyección (Δp = 10¹⁵ cm⁻³). Dibuja el diagrama de bandas con Ec, Ev, Ei, Fn y Fp en función de x, y debajo la curva δp(x).`,
        referencia: R`@@FIG08C@@<p>Tu dibujo debe tener: bandas planas (no hay campo apreciable); Fn plano y prácticamente en el EF de equilibrio (los electrones casi no cambian). Fp empieza debajo de Ei cerca de la inyección y sube hasta juntarse con EF lejos de x = 0. Mientras δp ≫ p₀, Fp sube kT por cada Lp (una recta). Donde Fp tiene pendiente hay corriente de huecos (Jp = µp·p·dFp/dx). δp(x) decae como Δp·e^(−x/Lp).</p>`
      }
    ],
    test: {
      aprobar: 0.8,
      preguntas: 10,
      banco: [
        { tipo: 'vf', texto: R`La difusión necesita un campo eléctrico para producir un flujo neto de portadores.`, respuesta: false,
          explicacion: R`Falso: basta un gradiente de concentración. El flujo neto viene del movimiento térmico al azar.` },
        { tipo: 'vf', texto: R`En un mismo gradiente de concentración, electrones y huecos se difunden en el mismo sentido, pero sus corrientes de difusión van en sentidos opuestos.`, respuesta: true,
          explicacion: R`Verdadero: los dos van hacia menor concentración, pero tienen carga opuesta.` },
        { tipo: 'vf', texto: R`La corriente de difusión de huecos tiene el mismo signo que dp/dx.`, respuesta: false,
          explicacion: R`Falso: Jp(dif) = −qDp·dp/dx; tiene el signo contrario al gradiente. La de electrones, Jn = +qDn·dn/dx, sí tiene el mismo signo.` },
        { tipo: 'vf', texto: R`Como los minoritarios son pocos, su corriente de difusión siempre es despreciable frente a la de los mayoritarios.`, respuesta: false,
          explicacion: R`Falso: la difusión depende del gradiente, no de la concentración. En un diodo la corriente es justamente difusión de minoritarios.` },
        { tipo: 'vf', texto: R`La relación de Einstein D/µ = kT/q se cumple igual para electrones que para huecos.`, respuesta: true,
          explicacion: R`Verdadero: se deduce pidiendo J = 0 en equilibrio para cada tipo de portador.` },
        { tipo: 'vf', texto: R`Si la temperatura aumenta y la movilidad se mantiene igual, el coeficiente de difusión aumenta.`, respuesta: true,
          explicacion: R`Verdadero: D = µkT/q, así que a µ constante D crece en proporción a T.` },
        { tipo: 'vf', texto: R`En equilibrio, un dopaje no uniforme produce un campo eléctrico interno y una pendiente en el nivel de Fermi.`, respuesta: false,
          explicacion: R`Falso: sí hay campo interno, pero EF es plano en equilibrio. La pendiente está en las bandas (Ei).` },
        { tipo: 'vf', texto: R`En un diagrama de bandas con campo eléctrico, el campo apunta «cuesta arriba» y los electrones derivan «cuesta abajo».`, respuesta: true,
          explicacion: R`Verdadero: ℰ = (1/q)·dEi/dx. El diagrama es de energía de electrones, así que ellos bajan.` },
        { tipo: 'vf', texto: R`A una distancia igual a Lp del punto de inyección ya no queda ningún portador en exceso.`, respuesta: false,
          explicacion: R`Falso: queda e⁻¹ ≈ 37 % del exceso. Lp es una distancia promedio.` },
        { tipo: 'vf', texto: R`Si el tiempo de vida τp se cuadruplica, la longitud de difusión se duplica.`, respuesta: true,
          explicacion: R`Verdadero: Lp = √(Dpτp), así que Lp crece con la raíz de τp: √4 = 2.` },
        { tipo: 'vf', texto: R`En el experimento de Haynes-Shockley, el ensanchamiento del pulso sirve para medir la movilidad.`, respuesta: false,
          explicacion: R`Falso: el tiempo de llegada da la movilidad; el ensanchamiento da el coeficiente de difusión.` },
        { tipo: 'vf', texto: R`El experimento de Haynes-Shockley mide propiedades de los portadores minoritarios.`, respuesta: true,
          explicacion: R`Verdadero: se inyecta un pulso de minoritarios (huecos en una barra tipo n).` },
        { tipo: 'vf', texto: R`En la ecuación de continuidad, el término −δp/τp representa la pérdida de portadores por recombinación.`, respuesta: true,
          explicacion: R`Verdadero: es la tasa de recombinación del exceso.` },
        { tipo: 'vf', texto: R`En estado estable puede haber corriente de huecos aunque el cuasi-Fermi Fp sea completamente plano.`, respuesta: false,
          explicacion: R`Falso: Jp = µp·p·dFp/dx. Sin pendiente en Fp no hay corriente de huecos.` },
        { tipo: 'vf', texto: R`Con inyección constante en un extremo de una barra larga, el exceso de portadores decae linealmente con la distancia.`, respuesta: false,
          explicacion: R`Falso: decae exponencialmente, δp(x) = Δp·e^(−x/Lp).` },
        { tipo: 'opcion', texto: R`En Si a 300 K, con µn = 1350 cm²/V·s, el coeficiente de difusión de electrones es aproximadamente:`,
          opciones: [R`35 cm²/s`, R`12.4 cm²/s`, R`5.2×10⁴ cm²/s`, R`0.0259 cm²/s`],
          correcta: 0, explicacion: R`Dn = 0.0259 × 1350 = 35 cm²/s. 12.4 es Dp (con µp = 480); 5.2×10⁴ sale de dividir en vez de multiplicar.` },
        { tipo: 'opcion', texto: R`Con un exceso Δp mantenido en x = 0 de una barra larga, la carga total de huecos en exceso almacenada es:`,
          opciones: [R`qA·Δp·Lp`, R`qA·Δp/Lp`, R`qA·Dp·Δp/Lp`, R`qA·Δp·Dp`],
          correcta: 0, explicacion: R`Se integra qAΔp·e^(−x/Lp) de 0 a ∞ y da qAΔpLp. qADpΔp/Lp es la corriente en x = 0, no la carga.` },
        { tipo: 'numerica', texto: R`Si tipo n con µp = 450 cm²/V·s y τp = 10 µs. ¿Cuánto vale Lp en µm? (300 K)`,
          respuesta: 108.0, tolerancia: 0.03, unidades: 'µm',
          explicacion: R`Dp = 0.0259 × 450 = 11.66 cm²/s; Lp = √(11.66 × 10⁻⁵) = 1.08×10⁻² cm = 108 µm.` },
        { tipo: 'numerica', texto: R`Haynes-Shockley en Ge tipo n: sondas a 0.8 cm, el pico llega en td = 0.21 ms y el ancho del pulso en el osciloscopio es Δt = 107 µs. ¿Cuánto vale Dp en cm²/s?`,
          respuesta: 49.45, tolerancia: 0.03, unidades: 'cm²/s',
          explicacion: R`Dp = (Δt·L)²/(16td³) = (107×10⁻⁶ × 0.8)² / (16 × (0.21×10⁻³)³) = 49.5 cm²/s.` },
        { tipo: 'numerica', texto: R`Con inyección estable en x = 0 de una barra larga, ¿qué porcentaje del exceso inicial queda a una distancia x = 2Lp?`,
          respuesta: 13.53, tolerancia: 0.03, unidades: '%',
          explicacion: R`δp/Δp = e⁻² = 0.135, es decir, 13.5 %.` }
      ]
    }
  });
})();
