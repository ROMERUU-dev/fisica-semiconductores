(function () {
  const R = String.raw;
  registrarSeccion({
    id: 's07',
    num: 7,
    titulo: 'Portadores en exceso: luz y recombinación',
    unidad: 'Unidad 4 · Portadores en exceso',
    libro: 'Streetman & Banerjee, 7ª ed., §4.1–4.3',
    minutos: 40,
    objetivos: [
      'Explicar qué pasa cuando llega un fotón con hν ≥ Eg o con hν < Eg, y calcular potencia absorbida y calor cedido a la red.',
      'Distinguir los tipos de luminiscencia (por cómo se excita) de la fluorescencia y la fosforescencia (por qué tan rápido emite).',
      'Usar el tiempo de vida τ para describir el decaimiento del exceso y la generación en estado estable (δn = gop·τ).',
      'Diferenciar recombinación directa, recombinación indirecta, centro de recombinación y trampa.',
      'Calcular niveles cuasi-Fermi y el cambio de conductividad que produce la luz.'
    ],
    lectura: R`
<p>Hasta ahora todo el curso fue en <b>equilibrio</b>: sin luz, sin corriente, sólo temperatura. En esta unidad metemos portadores <i>de más</i>, llamados portadores en exceso, por ejemplo con luz o inyectándolos a través de una unión. Vamos a ver cómo se crean, cómo desaparecen y cuánto duran. Casi todos los dispositivos (diodos, transistores, LEDs, celdas solares) funcionan gracias a ellos.</p>

<h3>1. Absorción óptica</h3>
<p>Cuando un fotón llega a un semiconductor pasa una de dos cosas. Si su energía es menor que la banda prohibida, ningún electrón de valencia tiene a dónde subir y el fotón sigue de largo: <mark>para fotones con hν &lt; Eg el semiconductor es transparente</mark>. Si hν ≥ Eg, un electrón de valencia absorbe el fotón y salta a la banda de conducción dejando un hueco: <mark>cada fotón absorbido crea un par electrón-hueco (EHP)</mark>. Ver qué longitudes de onda pasan y cuáles no es, de hecho, una forma precisa de medir Eg.</p>
<div class="formula">\[ \lambda\,(\mu\text{m}) = \frac{1.24}{E\,(\text{eV})} \]<p>Conversión entre la energía del fotón y su longitud de onda. Para el Si (1.11 eV) el corte está en ≈1.12 µm: la luz de λ mayor (menor energía) no se absorbe.</p></div>
<p>Si el fotón traía energía de sobra, el electrón recién excitado queda muy por encima de Ec. Esa energía extra dura poco: en unos cuantos choques con la red el electrón baja al fondo de la banda de conducción y la entrega como vibraciones de la red, es decir, como calor. A esto se le llama <b>termalización</b>. Después, cuando el par se recombina de forma radiativa, sale un fotón de energía ≈ Eg, <mark>sin importar qué tan energético era el fotón que creó el par</mark>.</p>
@@FIG07A@@
<p>La luz se va apagando conforme entra al material. Si I₀ es la intensidad que entra, a una profundidad x queda:</p>
<div class="formula">\[ I(x) = I_0\,e^{-\alpha x} \]<p>α es el coeficiente de absorción (cm⁻¹) y 1/α es la profundidad a la que la intensidad cae a 1/e ≈ 37 %. α es casi cero para hν &lt; Eg y crece muy rápido para hν &gt; Eg.</p></div>
<div class="ejemplo"><b>Ejemplo 4-1 en corto.</b> Llegan 10 mW de luz de 2 eV a una muestra de GaAs de 0.46 µm con α = 5×10⁴ cm⁻¹. Sale I = 10 mW·e^(−2.3) ≈ 1 mW, así que se absorben 9 mW. De cada fotón, la fracción (2 − 1.43)/2 = 28.5 % se va a la red como calor: 2.57 mW.</div>
<div class="trampa"><b>Trampa de examen.</b> «Un fotón de 2 eV absorbido en GaAs produce, al recombinarse el par, un fotón de 2 eV.» Falso: los 2 − 1.43 = 0.57 eV de sobra se pierden como calor por termalización, y el fotón emitido tiene ≈ Eg = 1.43 eV.</div>

<h3>2. Luminiscencia</h3>
<p>Luminiscencia es el nombre general de la emisión de luz cuando los portadores excitados regresan a su estado de equilibrio. <mark>Los tipos de luminiscencia se clasifican según cómo se excitan los portadores</mark>: <b>fotoluminiscencia</b> (excitación con fotones), <b>catodoluminiscencia</b> (con un haz de electrones de alta energía, como en los tubos de rayos catódicos) y <b>electroluminiscencia</b> (con corriente eléctrica, como en un LED). Es un proceso «frío»: a diferencia de la incandescencia no necesita calentar el material, y la mayoría de los procesos luminiscentes son más eficientes a <i>baja</i> temperatura.</p>
<p>Otra cosa distinta es qué tan rápido se emite la luz. Si la recombinación es directa, el par vive unos 10⁻⁸ s o menos y la luz se apaga casi al instante al quitar la excitación: eso es <b>fluorescencia</b>. Si hay niveles de trampa que retienen al electrón y lo sueltan poco a poco, la emisión sigue segundos o minutos después: <b>fosforescencia</b>. A esos materiales se les llama fósforos, como el ZnS, cuyo color depende de sus impurezas.</p>
<div class="trampa"><b>Trampa de examen.</b> «Los tres tipos de luminiscencia son fluorescencia, fosforescencia y electroluminiscencia.» Falso. Los tipos, según la excitación, son foto-, cátodo- y electroluminiscencia. Fluorescencia y fosforescencia sólo dicen qué tan rápido se emite.</div>

<h3>3. Recombinación directa y tiempo de vida</h3>
<p>En la recombinación directa un electrón de la banda de conducción cae a un hueco de la banda de valencia y la energía sale como fotón. La probabilidad de que un par se recombine es constante en el tiempo, así que la rapidez con que desaparecen los electrones es proporcional a cuántos electrones y cuántos huecos hay: αr·n·p. En equilibrio, la generación térmica αr·ni² compensa exactamente esa recombinación.</p>
<p>Ahora creamos un exceso δn = δp con un destello de luz. Si el material es tipo p y estamos en <b>bajo nivel de inyección</b> (exceso mucho menor que los mayoritarios, δn ≪ p₀), la ecuación se vuelve lineal y el exceso decae de forma exponencial:</p>
<div class="formula">\[ \delta n(t) = \Delta n\, e^{-t/\tau_n}, \qquad \tau_n = \frac{1}{\alpha_r\,(n_0+p_0)} \approx \frac{1}{\alpha_r\,p_0} \]<p>τn es el tiempo de vida de los minoritarios, el tiempo promedio que sobrevive un electrón en exceso. Δn es el exceso en t = 0.</p></div>
<p><mark>En bajo nivel de inyección los minoritarios cambian órdenes de magnitud y los mayoritarios casi no cambian</mark>. En el Ejemplo 4-2 (GaAs con Na = 10¹⁵ cm⁻³ y τ = 10 ns) los electrones pasan de n₀ = 10⁻³ a 10¹⁴ cm⁻³, mientras los huecos sólo suben de 10¹⁵ a 1.1×10¹⁵ cm⁻³. Como se recombinan en pares, con recombinación directa el exceso de mayoritarios decae exactamente al mismo ritmo que el de minoritarios.</p>

<h3>4. Recombinación indirecta, centros y trampas</h3>
<p>En Si y Ge, que son de banda indirecta, la recombinación banda a banda es muy poco probable porque el electrón tendría que cambiar su momento. <mark>En los materiales indirectos casi toda la recombinación pasa por niveles dentro de la banda prohibida, y la energía se entrega a la red como calor</mark>, no como luz. Cualquier impureza o defecto puede servir de escalón.</p>
<p>Un nivel Er lleno de electrones recombina un par en dos pasos: primero captura un hueco (equivale a que su electrón baje a la banda de valencia) y después captura un electrón de la banda de conducción. Al final el nivel queda como empezó y un par desapareció. Su nombre depende de qué es lo más probable que pase después de la primera captura:</p>
<table>
<tr><th></th><th>Centro de recombinación</th><th>Trampa</th></tr>
<tr><td>Después de capturar un portador…</td><td>lo más probable es que capture al de tipo <b>opuesto</b></td><td>lo más probable es que lo <b>reemita</b> a su banda</td></tr>
<tr><td>Efecto</td><td>aniquila el par</td><td>sólo retrasa la recombinación</td></tr>
</table>
<p><mark>Los niveles profundos, cerca del centro de la banda prohibida, son los mejores centros de recombinación</mark>. Los niveles cercanos a una banda sueltan rápido al portador y actúan más como trampas. El oro en Si (niveles a ~0.54 eV bajo Ec y ~0.35 eV sobre Ev) se agrega a propósito para <b>reducir</b> τ y conseguir diodos que conmuten rápido (§5.5).</p>
<div class="trampa"><b>Trampa de examen.</b> «Se dopa el Si con oro para aumentar el tiempo de vida de los portadores.» Falso: el oro crea centros de recombinación profundos que lo reducen.</div>

<h3>5. Estado estable y niveles cuasi-Fermi</h3>
<p>Con luz constante se suma una generación óptica gop (pares/cm³·s) a la térmica. El exceso crece hasta que la recombinación lo iguala: <mark>en estado estable δn = δp = gop·τ</mark>.</p>
<p>En esa situación n y p ya no cumplen n·p = ni². <mark>La ley de acción de masas n₀·p₀ = ni² sólo vale en equilibrio</mark>; con portadores en exceso, np &gt; ni². Para seguir dibujando diagramas de bandas se definen dos niveles: Fn para los electrones y Fp para los huecos.</p>
<div class="formula">\[ n = n_i\,e^{(F_n-E_i)/kT}, \qquad p = n_i\,e^{(E_i-F_p)/kT} \]<p>En equilibrio Fn = Fp = EF. La separación Fn − Fp mide qué tan lejos del equilibrio está el material.</p></div>
<p>En el Ejemplo 4-3 (Si con n₀ = 10¹⁴ cm⁻³, gop = 10¹⁹ cm⁻³s⁻¹ y τ = 2 µs) el exceso es 2×10¹³ cm⁻³. Fn queda 0.233 eV arriba de Ei, casi donde estaba EF (0.228 eV). En cambio Fp baja hasta 0.186 eV <i>debajo</i> de Ei, porque los huecos pasaron de 2.25×10⁶ a 2×10¹³ cm⁻³. <mark>El cuasi-Fermi de los minoritarios es el que se mueve mucho</mark>.</p>
<div class="clave"><b>Idea clave.</b> Un mismo exceso δn = δp casi no mueve a los mayoritarios ni a su cuasi-Fermi, pero cambia a los minoritarios en muchos órdenes de magnitud. Por eso en los dispositivos se habla siempre de «inyección de minoritarios».</div>

<h3>6. Fotoconductividad</h3>
<p>Los portadores en exceso suben la conductividad. Si cada electrón dura τn en su banda y cada hueco τp:</p>
<div class="formula">\[ \Delta\sigma = q\,g_{op}\,(\tau_n\mu_n + \tau_p\mu_p) \]<p>Para un fotodetector sensible conviene alta movilidad y tiempo de vida largo. Para uno rápido conviene τ corto, así que hay que buscar un compromiso.</p></div>
<p>Un fotoconductor responde sobre todo a fotones con energía cercana a Eg: los de menor energía no se absorben y los de mucha más energía se absorben en la superficie y casi no aportan. Por eso el CdS (2.42 eV) sirve para luz visible, y el Ge (0.67 eV) o el InSb (0.18 eV) para infrarrojo.</p>
<div class="trampa"><b>Trampa de examen.</b> «Para una fotorresistencia más sensible conviene un tiempo de vida corto.» Falso: Δσ crece con τ. Un τ corto la hace más rápida, pero menos sensible.</div>
`,
    actividades: [
      {
        tipo: 'tarjetas',
        titulo: 'Definiciones que pregunta el profe',
        tarjetas: [
          { frente: '¿Qué pasa con un fotón de energía menor que Eg?', reverso: R`No se absorbe: no hay estados a los que pueda subir un electrón de valencia. El material es transparente a esa luz.` },
          { frente: '¿Qué es la termalización?', reverso: R`El electrón excitado muy arriba de Ec pierde la energía sobrante (hν − Eg) en choques con la red, como calor, hasta llegar al fondo de la banda de conducción.` },
          { frente: '¿Qué es el coeficiente de absorción α?', reverso: R`Mide qué tan rápido se atenúa la luz: I(x) = I₀e^(−αx). 1/α es la profundidad donde la intensidad cae a 1/e.` },
          { frente: 'Tipos de luminiscencia', reverso: R`Según la excitación: fotoluminiscencia (fotones), catodoluminiscencia (haz de electrones) y electroluminiscencia (corriente).` },
          { frente: 'Fluorescencia vs fosforescencia', reverso: R`Fluorescencia: emisión rápida (~10⁻⁸ s), se apaga al quitar la excitación. Fosforescencia: emisión lenta que sigue después, porque hay trampas que retienen a los portadores.` },
          { frente: '¿Qué es el tiempo de vida τ?', reverso: R`El tiempo promedio que sobrevive un portador en exceso antes de recombinarse: δn(t) = Δn·e^(−t/τ).` },
          { frente: '¿Qué es bajo nivel de inyección?', reverso: R`Que el exceso de portadores es mucho menor que la concentración de mayoritarios. Los mayoritarios casi no cambian; los minoritarios sí, en órdenes de magnitud.` },
          { frente: 'Centro de recombinación vs trampa', reverso: R`Centro: tras capturar un portador, lo más probable es que capture al opuesto (aniquila el par). Trampa: lo más probable es que lo reemita a su banda (sólo retrasa).` },
          { frente: '¿Qué son los niveles cuasi-Fermi?', reverso: R`Fn y Fp, definidos para que fuera de equilibrio se cumpla n = ni·e^((Fn−Ei)/kT) y p = ni·e^((Ei−Fp)/kT). En equilibrio Fn = Fp = EF.` },
          { frente: '¿Qué es la fotoconductividad?', reverso: R`El aumento de conductividad por los pares que genera la luz: Δσ = q·gop(τnµn + τpµp).` }
        ]
      },
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: absorción en GaAs (Ejemplo 4-1)',
        enunciado: R`Una muestra de GaAs de 0.46 µm de espesor se ilumina con luz monocromática de hν = 2 eV. El coeficiente de absorción es α = 5×10⁴ cm⁻¹ y la potencia incidente es 10 mW (Eg = 1.43 eV). Calcula (a) la potencia absorbida, (b) la potencia que se va a la red como calor antes de recombinar y (c) cuántos fotones por segundo se emiten si cada fotón absorbido produce uno emitido.`,
        pasos: [
          R`<b>Luz que sale.</b> Pasa el espesor a cm: 0.46 µm = 0.46×10⁻⁴ cm. Entonces αl = (5×10⁴)(0.46×10⁻⁴) = 2.3 y \( I_t = I_0 e^{-\alpha l} = 10\ \text{mW}\cdot e^{-2.3} \approx 1\ \text{mW} \).`,
          R`<b>(a) Potencia absorbida.</b> 10 − 1 = 9 mW = 9×10⁻³ J/s.`,
          R`<b>(b) Calor a la red.</b> Cada fotón de 2 eV deja 2 − 1.43 = 0.57 eV como calor, que es la fracción 0.57/2 = 0.285 de su energía. Calor = 0.285 × 9 mW = 2.57 mW.`,
          R`<b>(c) Fotones emitidos.</b> Fotones absorbidos por segundo = potencia / energía por fotón = 9×10⁻³ / (2 × 1.6×10⁻¹⁹) = 2.81×10¹⁶ s⁻¹. Con eficiencia cuántica perfecta se emiten los mismos.`,
          R`<b>Comprobación.</b> La potencia que queda para luz es 9 − 2.57 = 6.43 mW. Dividida entre 1.43 eV por fotón: 6.43×10⁻³ / (1.43 × 1.6×10⁻¹⁹) = 2.81×10¹⁶ s⁻¹. Coincide.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: cuasi-Fermi de los huecos',
        enunciado: R`Una muestra de Si tipo n con n₀ = 10¹⁵ cm⁻³ se ilumina de manera uniforme y constante. La luz genera gop = 5×10¹⁹ pares/cm³·s y τn = τp = 2 µs. ¿A cuántos eV debajo de Ei queda el cuasi-Fermi de huecos Fp? (Ei − Fp, a 300 K, ni = 1.5×10¹⁰ cm⁻³)`,
        respuesta: 0.228,
        tolerancia: 0.03,
        unidades: 'eV',
        pasos: [
          R`Exceso en estado estable: δp = gop·τ = (5×10¹⁹)(2×10⁻⁶) = 10¹⁴ cm⁻³. Es bajo nivel de inyección porque 10¹⁴ ≪ 10¹⁵.`,
          R`Huecos en equilibrio: p₀ = ni²/n₀ = 2.25×10²⁰/10¹⁵ = 2.25×10⁵ cm⁻³, despreciable. Entonces p ≈ 10¹⁴ cm⁻³.`,
          R`\( E_i - F_p = kT\ln\frac{p}{n_i} = 0.0259\,\ln\frac{10^{14}}{1.5\times10^{10}} = 0.0259 \times 8.80 = 0.228\ \text{eV} \)`,
          R`Compara con los electrones: Fn − Ei = 0.0259·ln(1.1×10¹⁵/1.5×10¹⁰) = 0.290 eV, contra EF − Ei = 0.288 eV en la oscuridad. Fn casi no se movió; Fp pasó de estar 0.288 eV <i>arriba</i> de Ei a 0.228 eV <i>abajo</i>.`
        ]
      },
      {
        tipo: 'relacionar',
        titulo: 'Relaciona cada término con su descripción',
        pares: [
          { a: 'Fotoluminiscencia', b: 'Excitación con fotones' },
          { a: 'Catodoluminiscencia', b: 'Excitación con un haz de electrones de alta energía' },
          { a: 'Electroluminiscencia', b: 'Excitación con corriente (LED)' },
          { a: 'Fluorescencia', b: 'Emisión que se apaga en ~10⁻⁸ s' },
          { a: 'Fosforescencia', b: 'Emisión que sigue después de quitar la excitación' },
          { a: 'Termalización', b: 'El electrón cede a la red la energía hν − Eg' },
          { a: 'Centro de recombinación', b: 'Captura un portador y luego al opuesto' }
        ]
      },
      {
        tipo: 'dibujo',
        titulo: 'Dibuja en la pizarra: cuasi-Fermi del Ejemplo 4-3',
        enunciado: R`Dibuja el diagrama de bandas del Si con n₀ = 10¹⁴ cm⁻³ iluminado (gop = 10¹⁹ cm⁻³s⁻¹, τ = 2 µs). Marca Ec, Ev, Ei, el EF de equilibrio y los cuasi-Fermi Fn y Fp con sus distancias a Ei.`,
        referencia: R`@@FIG07B@@<p>Tu dibujo debe tener: Fn apenas arriba del EF de equilibrio (0.233 contra 0.228 eV sobre Ei), porque los electrones son mayoritarios y casi no cambian. Fp muy abajo, 0.186 eV <i>debajo</i> de Ei, porque los huecos subieron de 2.25×10⁶ a 2×10¹³ cm⁻³. La separación Fn − Fp ≈ 0.42 eV es la medida de qué tan fuera de equilibrio está la muestra.</p>`
      }
    ],
    test: {
      aprobar: 0.8,
      preguntas: 10,
      banco: [
        { tipo: 'vf', texto: R`Un fotón con energía menor que Eg puede crear un par electrón-hueco si la intensidad de la luz es suficientemente alta.`, respuesta: false,
          explicacion: R`Falso: la intensidad sólo cambia cuántos fotones llegan. Cada fotón necesita hν ≥ Eg para ser absorbido; si no, el material es transparente.` },
        { tipo: 'vf', texto: R`La energía del fotón emitido por recombinación banda a banda es aproximadamente Eg, aunque el fotón absorbido haya tenido mucha más energía.`, respuesta: true,
          explicacion: R`Verdadero: el excedente hν − Eg se pierde como calor (termalización) antes de recombinar.` },
        { tipo: 'vf', texto: R`Cuanto mayor es el coeficiente de absorción α, más profundo penetra la luz en el material.`, respuesta: false,
          explicacion: R`Falso: la profundidad de penetración es 1/α. Un α grande significa que la luz se absorbe muy cerca de la superficie.` },
        { tipo: 'vf', texto: R`Fluorescencia y fosforescencia son dos de los tipos de luminiscencia según el mecanismo de excitación.`, respuesta: false,
          explicacion: R`Falso: por excitación los tipos son foto-, cátodo- y electroluminiscencia. Fluorescencia y fosforescencia describen la rapidez de la emisión.` },
        { tipo: 'vf', texto: R`La catodoluminiscencia se produce al bombardear el material con electrones de alta energía.`, respuesta: true,
          explicacion: R`Verdadero: «cátodo» se refiere al haz de electrones, como en los tubos de rayos catódicos.` },
        { tipo: 'vf', texto: R`La luminiscencia, igual que la incandescencia, se vuelve más eficiente al aumentar la temperatura.`, respuesta: false,
          explicacion: R`Falso: la luminiscencia es un proceso «frío»; la mayoría de los procesos luminiscentes son más eficientes a baja temperatura.` },
        { tipo: 'vf', texto: R`En un material tipo p con bajo nivel de inyección, el tiempo de vida de los electrones en exceso depende principalmente de la concentración de huecos p₀.`, respuesta: true,
          explicacion: R`Verdadero: τn = 1/[αr(n₀ + p₀)] ≈ 1/(αr·p₀) porque p₀ ≫ n₀.` },
        { tipo: 'vf', texto: R`En bajo nivel de inyección, la concentración de portadores mayoritarios cambia varios órdenes de magnitud.`, respuesta: false,
          explicacion: R`Falso: los mayoritarios casi no cambian (en el Ejemplo 4-2 pasan de 10¹⁵ a 1.1×10¹⁵); los que cambian órdenes de magnitud son los minoritarios.` },
        { tipo: 'vf', texto: R`En Si la mayor parte de la recombinación emite luz, porque la recombinación ocurre de banda a banda.`, respuesta: false,
          explicacion: R`Falso: el Si es de banda indirecta; casi toda su recombinación pasa por niveles en la banda prohibida y la energía se va como calor.` },
        { tipo: 'vf', texto: R`Una trampa es un nivel que, después de capturar un portador, lo más probable es que capture al portador de tipo opuesto.`, respuesta: false,
          explicacion: R`Falso: eso describe a un centro de recombinación. En una trampa lo más probable es que el portador sea reemitido a su banda.` },
        { tipo: 'vf', texto: R`Los niveles cercanos al centro de la banda prohibida son mejores centros de recombinación que los niveles cercanos a una banda.`, respuesta: true,
          explicacion: R`Verdadero: un nivel profundo retiene al portador (cuesta mucha energía reemitirlo), así que da tiempo a que llegue el portador opuesto.` },
        { tipo: 'vf', texto: R`Se agrega oro al Si para aumentar el tiempo de vida de los portadores.`, respuesta: false,
          explicacion: R`Falso: el oro forma centros de recombinación profundos que reducen τ; se usa para hacer diodos de conmutación rápida.` },
        { tipo: 'vf', texto: R`Con iluminación constante, en estado estable se sigue cumpliendo np = ni².`, respuesta: false,
          explicacion: R`Falso: np = ni² sólo vale en equilibrio. Con portadores en exceso np > ni², y por eso se usan dos cuasi-Fermi.` },
        { tipo: 'vf', texto: R`En un material tipo n iluminado, el cuasi-Fermi de huecos Fp se aleja del EF de equilibrio mucho más que el cuasi-Fermi de electrones Fn.`, respuesta: true,
          explicacion: R`Verdadero: los huecos son minoritarios y cambian órdenes de magnitud; los electrones casi no cambian.` },
        { tipo: 'opcion', texto: R`En recombinación directa con bajo nivel de inyección, el tiempo de vida es:`,
          opciones: [R`\( \tau = 1/[\alpha_r(n_0+p_0)] \)`, R`\( \tau = \alpha_r(n_0+p_0) \)`, R`\( \tau = 1/(\alpha_r n_i^2) \)`, R`\( \tau = 1/(\alpha_r\,\delta n) \)`],
          correcta: 0, explicacion: R`Al despreciar δn² y linealizar queda dδn/dt = −αr(n₀ + p₀)δn, de donde τ = 1/[αr(n₀ + p₀)].` },
        { tipo: 'opcion', texto: R`¿Cuál de estas luces NO genera pares electrón-hueco en Si (Eg = 1.11 eV)?`,
          opciones: [R`λ = 1.3 µm`, R`λ = 1.0 µm`, R`λ = 0.8 µm`, R`λ = 0.5 µm`],
          correcta: 0, explicacion: R`E = 1.24/λ. Para 1.3 µm, E = 0.95 eV < 1.11 eV y no se absorbe. Las otras tienen 1.24, 1.55 y 2.48 eV.` },
        { tipo: 'opcion', texto: R`En el Ejemplo 4-3 (Si tipo n iluminado), ¿qué nivel se desplaza más respecto al EF de equilibrio?`,
          opciones: [R`Fp`, R`Fn`, R`Ei`, R`Ec`],
          correcta: 0, explicacion: R`Fp pasa de 0.228 eV arriba de Ei a 0.186 eV abajo; Fn sólo sube de 0.228 a 0.233 eV. Ei y Ec no se mueven.` },
        { tipo: 'numerica', texto: R`En GaAs se crea un exceso Δn = 10¹⁴ cm⁻³ en t = 0 con τ = 10 ns (bajo nivel de inyección). ¿Cuántos ns tarda el exceso en caer al 1 % de su valor inicial?`,
          respuesta: 46.05, tolerancia: 0.03, unidades: 'ns',
          explicacion: R`0.01 = e^(−t/τ) → t = τ·ln(100) = 10 ns × 4.605 = 46.1 ns.` },
        { tipo: 'numerica', texto: R`Con los datos del Ejemplo 4-3 (gop = 10¹⁹ cm⁻³s⁻¹, τn = τp = 2 µs) y µn = 1350, µp = 480 cm²/V·s, ¿cuánto vale Δσ en (Ω·cm)⁻¹?`,
          respuesta: 5.856e-3, tolerancia: 0.03, unidades: '(Ω·cm)⁻¹',
          explicacion: R`Δσ = q·gop(τnµn + τpµp) = (1.6×10⁻¹⁹)(10¹⁹)(2×10⁻⁶)(1350 + 480) = 5.86×10⁻³ (Ω·cm)⁻¹.` },
        { tipo: 'numerica', texto: R`Una capa de 1 µm de un semiconductor tiene α = 10⁴ cm⁻¹ para cierta luz. ¿Qué porcentaje de la luz que entra se absorbe en la capa? (ignora reflexiones)`,
          respuesta: 63.2, tolerancia: 0.03, unidades: '%',
          explicacion: R`αx = (10⁴)(10⁻⁴) = 1. Sale e⁻¹ = 36.8 %, así que se absorbe 1 − e⁻¹ = 63.2 %.` }
      ]
    }
  });
})();
