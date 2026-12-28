// ESCUELA DOMINICAL. Cada historia: título | pasaje | texto (párrafos separados por ¶) | enseñanza
// Debajo, sus preguntas: * pregunta | respuesta correcta | otras dos
const HISTORIAS = `
La creación|Génesis 1-2|Al principio no había árboles, ni mar, ni estrellas. Solo Dios. Entonces él habló: "Sea la luz", y la luz apareció.¶En seis días hizo el cielo, la tierra, las plantas, el sol y la luna, los peces, las aves y los animales. Al final hizo algo especial: al hombre y a la mujer, a su imagen.¶Vio todo lo que había hecho, y era muy bueno. El séptimo día descansó.|Dios te hizo a propósito, y lo que él hace es bueno.
* ¿Qué fue lo primero que dijo Dios?|Sea la luz|Haya peces|Vengan los árboles
* ¿A imagen de quién fueron hechos el hombre y la mujer?|De Dios|De los ángeles|De nadie
* ¿Qué hizo Dios el séptimo día?|Descansó|Hizo las aves|Hizo el mar
Adán y Eva|Génesis 3|Adán y Eva vivían en el huerto del Edén. Podían comer de todos los árboles, menos de uno.¶La serpiente engañó a Eva diciéndole que Dios no hablaba en serio. Eva comió, le dio a Adán, y los dos se escondieron con vergüenza.¶Dios los buscó. Hubo consecuencias y tuvieron que salir del huerto, pero Dios mismo les hizo ropa y prometió que un día alguien vencería a la serpiente.|Cuando fallamos, Dios nos busca. No hay que esconderse de él.
* ¿Quién engañó a Eva?|La serpiente|Un león|Adán
* ¿Qué hicieron después de comer?|Se escondieron|Se durmieron|Cantaron
* ¿Quién les hizo ropa?|Dios|Un ángel|Sus hijos
Caín y Abel|Génesis 4|Caín cultivaba la tierra y Abel cuidaba ovejas. Los dos trajeron una ofrenda a Dios. A Dios le agradó la de Abel, y Caín se enojó mucho.¶Dios le advirtió a Caín que el pecado estaba a la puerta y que debía dominarlo. Caín no hizo caso y mató a su hermano.¶"¿Dónde está tu hermano?", le preguntó Dios. Caín contestó: "¿Soy yo guarda de mi hermano?".|El enojo se tiene que detener a tiempo. Sí debemos cuidar a nuestros hermanos.
* ¿A qué se dedicaba Abel?|Cuidaba ovejas|Era pescador|Hacía casas
* ¿Qué sintió Caín?|Enojo|Alegría|Sueño
* ¿Qué le aconsejó Dios a Caín?|Dominar el pecado|Irse lejos|Comprar ovejas
El arca de Noé|Génesis 6-9|La gente se había vuelto muy violenta, pero Noé caminaba con Dios. Dios le mandó construir un arca enorme, y Noé obedeció.¶Entraron su familia y los animales. Llovió cuarenta días y cuarenta noches, y el agua cubrió la tierra.¶Cuando bajó el agua, una paloma volvió con una hoja de olivo. Noé dio gracias, y Dios puso el arcoíris como señal de su promesa.|Obedecer a Dios vale la pena, aunque los demás no lo entiendan.
* ¿Cuántos días llovió?|Cuarenta|Siete|Cien
* ¿Qué trajo la paloma?|Una hoja de olivo|Un pez|Una flor
* ¿Qué señal puso Dios en el cielo?|El arcoíris|Una estrella|Una nube negra
La torre de Babel|Génesis 11|Todos hablaban el mismo idioma. Quisieron construir una ciudad y una torre que llegara al cielo para hacerse famosos.¶No le preguntaron a Dios: solo pensaban en su propio nombre. Entonces Dios confundió su lengua. Uno pedía ladrillos y el otro no entendía.¶Dejaron la obra y se fueron por toda la tierra.|Lo que se hace por orgullo no llega lejos.
* ¿Para qué querían la torre?|Para hacerse famosos|Para guardar trigo|Para ver el mar
* ¿Qué confundió Dios?|Su lengua|Su comida|Sus animales
* ¿Qué pasó con la gente?|Se fue por toda la tierra|Terminó la torre|Se quedó dormida
Dios llama a Abraham|Génesis 12|Abram vivía con su familia cuando Dios le dijo: "Vete a la tierra que te mostraré". No le dio un mapa, le dio una promesa: haría de él una nación grande, y en él serían bendecidas todas las familias.¶Abram tenía setenta y cinco años. Salió con Sarai, su esposa, y con su sobrino Lot.¶En cada lugar donde paraba, hacía un altar para adorar a Dios.|La fe camina aunque no conozca todo el camino.
* ¿Cuántos años tenía Abram al salir?|Setenta y cinco|Veinte|Cien
* ¿Cómo se llamaba su sobrino?|Lot|Isaac|Noé
* ¿Qué hacía donde paraba?|Un altar|Un pozo de oro|Una torre
Las estrellas y la risa|Génesis 15; 18; 21|Abraham y Sara ya eran viejos y no tenían hijos. Una noche Dios llevó a Abraham afuera y le dijo que contara las estrellas: así de grande sería su familia.¶Tiempo después llegaron tres visitantes. Abraham les dio de comer, y uno anunció que Sara tendría un hijo. Sara se rió: ¡ya era muy grande!¶Pero nació Isaac, cuyo nombre recuerda la risa. Abraham tenía cien años.|Nada es demasiado difícil para Dios.
* ¿Qué le mandó contar Dios a Abraham?|Las estrellas|Las ovejas|Los camellos
* ¿Qué hizo Sara al oír la noticia?|Se rió|Se enojó|Corrió
* ¿Cómo se llamó el hijo?|Isaac|Jacob|José
Dios ve a Agar|Génesis 16; 21|Agar era la sierva de Sara. Hubo problemas en la casa, y Agar terminó sola en el desierto con su hijo Ismael.¶Se les acabó el agua. Agar puso al muchacho bajo un arbusto y lloró.¶Dios oyó la voz del niño y habló con ella. Le abrió los ojos, y Agar vio un pozo. Ella ya le había puesto un nombre a Dios: el que me ve.|Dios ve al que nadie mira y oye al que llora.
* ¿Cómo se llamaba el hijo de Agar?|Ismael|Esaú|Leví
* ¿Qué se les acabó en el desierto?|El agua|El pan|La leña
* ¿Qué le mostró Dios?|Un pozo|Una casa|Un camello
Abraham e Isaac en el monte|Génesis 22|Dios probó a Abraham: le pidió que le entregara a Isaac, su hijo amado. Abraham confió en que Dios sabía lo que hacía.¶En el camino, Isaac preguntó dónde estaba el cordero. "Dios proveerá", contestó su padre.¶En el momento decisivo, el ángel de Jehová lo detuvo. Dios nunca quiso que Isaac muriera. Entre los arbustos había un carnero, y ese fue el sacrificio.|Dios provee. Muchos años después, él mismo se entregó por nosotros en Jesús.
* ¿Qué preguntó Isaac?|Dónde estaba el cordero|Cuánto faltaba|Qué iban a comer
* ¿Quién detuvo a Abraham?|El ángel de Jehová|Sara|Un pastor
* ¿Qué había entre los arbustos?|Un carnero|Una paloma|Un león
Rebeca en el pozo|Génesis 24|Abraham mandó a su siervo a buscar esposa para Isaac. El siervo llegó cansado junto a un pozo y oró: la joven que le ofreciera agua a él y también a sus camellos sería la indicada.¶No había terminado de orar cuando llegó Rebeca. Le dio de beber, y luego sacó agua para los diez camellos. ¡Era muchísima agua!¶El siervo adoró a Dios. Rebeca aceptó ir, e Isaac la amó.|La amabilidad se nota en lo que haces por otros.
* ¿Dónde encontró el siervo a Rebeca?|Junto a un pozo|En una fiesta|En el mercado
* ¿Cuántos camellos llevaba el siervo?|Diez|Dos|Cincuenta
* ¿Qué hizo el siervo al llegar?|Oró|Se durmió|Se regresó
Jacob y Esaú|Génesis 25; 27|Isaac y Rebeca tuvieron gemelos. Esaú era cazador y velludo; Jacob era tranquilo.¶Un día Esaú llegó con hambre y cambió su derecho de hijo mayor por un plato de lentejas.¶Más tarde Jacob se vistió como su hermano y engañó a su padre, que ya no veía, para recibir la bendición. Esaú se enojó tanto que Jacob tuvo que huir.|No cambies lo valioso por algo del momento, y no consigas nada con engaños.
* ¿Por qué cambió Esaú su derecho?|Por un plato de lentejas|Por un caballo|Por una túnica
* ¿Qué era Esaú?|Cazador|Pescador|Rey
* ¿Qué hizo Jacob después del engaño?|Huyó|Hizo una fiesta|Se durmió en su casa
La escalera de Jacob|Génesis 28|Jacob huía solo. Al anochecer puso una piedra por almohada y se durmió.¶Soñó con una escalera que llegaba al cielo, y ángeles que subían y bajaban por ella. Dios le dijo: "Yo estoy contigo, y te guardaré por dondequiera que vayas".¶Despertó asombrado: "Jehová está en este lugar, y yo no lo sabía". Y lo llamó Betel, que significa casa de Dios.|Dios está contigo también cuando te sientes lejos de casa.
* ¿Qué usó Jacob como almohada?|Una piedra|Su ropa|Un tronco
* ¿Quiénes subían y bajaban?|Ángeles|Ovejas|Soldados
* ¿Cómo llamó a ese lugar?|Betel|Belén|Babel
Jacob vuelve a casa|Génesis 32-33|Pasaron muchos años. Jacob tenía ya una familia grande y volvía a su tierra, pero le daba miedo encontrarse con Esaú.¶Una noche luchó hasta el amanecer con un varón misterioso y no lo soltó hasta recibir su bendición. Desde entonces se llamó Israel.¶Al día siguiente vio venir a Esaú con cuatrocientos hombres. Esaú corrió, lo abrazó, y los dos lloraron.|Pedir perdón da miedo, pero Dios puede preparar el corazón del otro.
* ¿Qué nuevo nombre recibió Jacob?|Israel|Abraham|Judá
* ¿Qué hizo Esaú al verlo?|Corrió y lo abrazó|Le gritó|Se escondió
* ¿Cuántos hombres venían con Esaú?|Cuatrocientos|Doce|Mil
José, el soñador|Génesis 37|José tenía diecisiete años, y su papá, Jacob, le regaló una túnica de colores. Sus hermanos le tenían envidia.¶José soñó que las gavillas de sus hermanos se inclinaban ante la suya, y se los contó. Se enojaron más.¶Un día lo echaron en una cisterna y luego lo vendieron por veinte piezas de plata a unos mercaderes que iban a Egipto. A su papá le hicieron creer que un animal lo había matado.|La envidia lastima a toda la familia.
* ¿Qué le regaló Jacob a José?|Una túnica de colores|Un anillo|Un camello
* ¿Por cuántas piezas de plata lo vendieron?|Veinte|Treinta|Cien
* ¿A dónde lo llevaron?|A Egipto|A Roma|A Babilonia
José en Egipto|Génesis 39-41|En Egipto, José fue esclavo de Potifar y trabajó con honradez. La esposa de Potifar lo acusó con mentiras, y José terminó en la cárcel. Pero Dios estaba con él.¶Allí explicó los sueños de dos presos. Dos años después, Faraón soñó con siete vacas gordas y siete flacas, y nadie entendía el sueño.¶Llamaron a José. Dijo que vendrían siete años de abundancia y siete de hambre. Faraón lo puso a cargo de todo Egipto.|Sé fiel aunque sea injusto lo que te pasa. Dios no te ha olvidado.
* ¿Para quién trabajó José primero?|Potifar|Moisés|Labán
* ¿Cuántas vacas flacas soñó Faraón?|Siete|Tres|Diez
* ¿Quién explicó el sueño?|José|Un mago|Esaú
José perdona|Génesis 42-50|Llegó el hambre, y los hermanos de José fueron a Egipto a comprar trigo. No lo reconocieron, pero él a ellos sí.¶José los probó para ver si habían cambiado. Judá se ofreció a quedarse como esclavo para que el menor, Benjamín, volviera con su padre. José no pudo más y lloró: "¡Yo soy José!".¶Los perdonó y trajo a toda la familia. "Ustedes pensaron mal contra mí, pero Dios lo encaminó a bien", les dijo.|Perdonar rompe la cadena del rencor.
* ¿A qué fueron los hermanos a Egipto?|A comprar trigo|A vender ovejas|A pelear
* ¿Quién era el hermano menor?|Benjamín|Rubén|Leví
* ¿Qué hizo José con sus hermanos?|Los perdonó|Los encerró para siempre|Los echó
Moisés en la canastilla|Éxodo 1-2|En Egipto, un nuevo Faraón tuvo miedo de los hebreos. Los hizo esclavos y mandó echar al río a los niños recién nacidos.¶Una mamá escondió a su bebé tres meses. Después lo puso en una canastilla entre los juncos del Nilo, y su hermana se quedó vigilando.¶La hija de Faraón lo encontró llorando y se compadeció. Lo llamó Moisés. Su hermana ofreció buscar quien lo criara, ¡y trajo a su propia mamá!|Dios cuida su plan y usa a personas valientes.
* ¿Dónde puso la mamá al bebé?|En una canastilla|En una cueva|En un barco
* ¿Quién lo encontró?|La hija de Faraón|Un pescador|Un soldado
* ¿Quién se quedó vigilando?|Su hermana|Su tío|Un ángel
La zarza que ardía|Éxodo 3-4|Moisés creció, huyó de Egipto y fue pastor cuarenta años. Un día vio una zarza que ardía sin quemarse.¶"Quita tus zapatos, porque el lugar en que estás es santo", le dijo Dios. Había visto el dolor de su pueblo y quería mandar a Moisés a liberarlo.¶Moisés puso pretextos: que no lo creerían, que hablaba mal. Dios le contestó que iría con él y le dio a su hermano Aarón para ayudarle.|Dios no escoge a los que se creen listos, sino que acompaña a los que llama.
* ¿Qué tenía de raro la zarza?|Ardía sin quemarse|Hablaba en verso|Tenía frutas de oro
* ¿Qué se tuvo que quitar Moisés?|Los zapatos|El manto|El cinto
* ¿Quién le ayudaría a hablar?|Aarón|Josué|Jetro
Las diez plagas|Éxodo 7-12|"Deja ir a mi pueblo", le dijo Moisés a Faraón. Faraón se negó, y vinieron las plagas: agua hecha sangre, ranas, piojos, moscas, enfermedad, úlceras, granizo, langostas y tinieblas.¶Cada vez Faraón prometía, y luego se arrepentía.¶Antes de la última, Dios mandó a su pueblo sacrificar un cordero y poner la sangre en la puerta. La muerte pasó de largo en esas casas. Esa noche salieron libres. Fue la Pascua.|Un corazón duro lastima a muchos. La sangre del cordero nos recuerda a Jesús.
* ¿Cuántas plagas hubo?|Diez|Siete|Doce
* ¿Qué pusieron en la puerta?|La sangre del cordero|Flores|Aceite
* ¿Cómo se llama esa fiesta?|Pascua|Pentecostés|Navidad
El mar se abre|Éxodo 14-15|Israel acampó junto al mar, y Faraón salió a perseguirlos con sus carros. El pueblo gritó de miedo.¶"No teman; Jehová peleará por ustedes", dijo Moisés. Extendió su vara, y Dios mandó un viento fuerte toda la noche. El mar se abrió, y pasaron en seco.¶Los egipcios entraron detrás, y las aguas volvieron. Del otro lado, Miriam tomó un pandero y todas cantaron.|Cuando no hay salida, Dios puede abrir una.
* ¿Quién perseguía a Israel?|Faraón|Goliat|Herodes
* ¿Cómo cruzaron el mar?|En seco|En barcos|Nadando
* ¿Qué tocó Miriam?|Un pandero|Un arpa|Una trompeta
Maná y mandamientos|Éxodo 16; 20|En el desierto el pueblo tuvo hambre y se quejó. Dios mandó maná, un pan que aparecía cada mañana. Tenían que juntar solo lo de cada día.¶Luego llegaron al monte Sinaí. Hubo truenos, relámpagos y humo, y Dios les dio los diez mandamientos.¶Les enseñaban a amar a Dios sobre todo, a honrar a sus padres, a no matar, no robar y no mentir.|Dios nos da lo de cada día, y sus mandamientos nos cuidan.
* ¿Qué mandó Dios para comer?|Maná|Manzanas|Miel
* ¿En qué monte dio los mandamientos?|Sinaí|Carmelo|Olivos
* ¿Cuántos mandamientos son?|Diez|Cinco|Doce
`.trim().split('\n').reduce((l, r) => {
  if (r[0] === '*') { const [q, ...o] = r.slice(2).split('|'); l.at(-1).p.push([q, o]); }
  else { const [t, c, x, e] = r.split('|'); l.push({ t, c, x: x.split('¶'), e, p: [] }); }
  return l;
}, []);

// Más preguntas para la trivia: pregunta | correcta | otras dos
const TRIVIA = `
¿Quién venció a Goliat?|David|Saúl|Sansón
¿En qué ciudad nació Jesús?|Belén|Nazaret|Jerusalén
¿Quién estuvo dentro de un gran pez?|Jonás|Pedro|Elías
¿A quién echaron en el foso de los leones?|Daniel|José|Pablo
¿Cuántos discípulos escogió Jesús?|Doce|Diez|Siete
¿Quién bautizó a Jesús?|Juan el Bautista|Pedro|Felipe
¿Quién negó a Jesús tres veces?|Pedro|Tomás|Andrés
¿Quién subió a un árbol para ver a Jesús?|Zaqueo|Mateo|Lázaro
¿Cuál es el primer libro de la Biblia?|Génesis|Salmos|Mateo
¿Cuál es el último libro de la Biblia?|Apocalipsis|Judas|Hechos
¿Cuántos libros tiene la Biblia?|66|50|72
¿Qué día se derramó el Espíritu Santo?|Pentecostés|La Pascua|El sábado
¿En qué nombre mandó Pedro bautizarse en Hechos 2:38?|Jesucristo|Moisés|Juan
¿Cuántas personas se bautizaron el día de Pentecostés?|Como tres mil|Doce|Como cien
¿Qué fue primero el trabajo de Pedro?|Pescador|Médico|Carpintero
¿Quién escribió el libro de los Hechos?|Lucas|Pablo|Marcos
¿A quién resucitó Jesús después de cuatro días?|Lázaro|Jairo|Esteban
¿Qué construyó Salomón?|El templo|El arca|La torre de Babel
¿Quién fue la reina valiente que salvó a su pueblo?|Ester|Rut|Dalila
¿Con cuántos panes alimentó Jesús a cinco mil?|Cinco|Doce|Siete
¿Quién guió al pueblo después de Moisés?|Josué|Caleb|Aarón
¿Qué perdió Sansón cuando le cortaron el cabello?|La fuerza|La vista|La voz
¿Quién era la suegra de Rut?|Noemí|Sara|Marta
¿Cómo se llamaba Pablo antes?|Saulo|Simón|Silas
¿En qué lugar oró Jesús antes de ser arrestado?|Getsemaní|Betania|Capernaum
¿Quiénes cantaban en la cárcel a medianoche?|Pablo y Silas|Pedro y Juan|David y Jonatán
¿De dónde era el eunuco que bautizó Felipe?|Etiopía|Roma|Egipto
¿Cuántos días estuvo Lázaro en el sepulcro?|Cuatro|Tres|Siete
¿Qué dice Deuteronomio 6:4 de Dios?|Que es uno|Que son dos|Que son tres
¿Qué animal habló con Balaam?|Un asno|Un león|Un cuervo
`.trim().split('\n').map(r => { const [q, ...o] = r.split('|'); return [q, o]; });

// ¿Quién soy?: nombre | tres pistas, de difícil a fácil
const QUIEN = `
Noé|Tuve tres hijos|Dios me mandó construir algo muy grande|Metí animales en un arca
Moisés|Mi hermana me vigiló desde los juncos|Fui pastor en el desierto|Pasé el mar en seco con mi pueblo
José|Interpreté sueños en la cárcel|Mis hermanos me vendieron|Mi papá me regaló una túnica de colores
Abraham|Salí de mi tierra sin saber a dónde iba|Dios me mandó contar las estrellas|Fui papá de Isaac a los cien años
David|Toqué el arpa para un rey|Cuidaba las ovejas de mi papá|Vencí a un gigante con una honda
Ester|Me crió mi primo Mardoqueo|Llegué a ser reina|Arriesgué la vida para salvar a mi pueblo
Daniel|Oraba tres veces al día|Viví en Babilonia|Dormí entre leones
Jonás|Me subí a un barco para huir|Prediqué en Nínive|Estuve tres días dentro de un pez
Pedro|Mi hermano se llama Andrés|Caminé un poco sobre el agua|Negué a Jesús y lloré; luego prediqué en Pentecostés
Pablo|Era fabricante de tiendas|Una luz me tiró al suelo camino a Damasco|Escribí muchas cartas a las iglesias
Rut|Era de Moab|Recogía espigas en el campo de Booz|Le dije a Noemí: tu pueblo será mi pueblo
Sansón|Desde niño no me cortaban el cabello|Maté un león con las manos|Dalila me engañó
Jacob|Usé una piedra de almohada|Tuve doce hijos|Me cambiaron el nombre por Israel
Zaqueo|Era rico y cobraba impuestos|Soy bajito|Me subí a un árbol para ver a Jesús
Rebeca|Fui muy amable junto a un pozo|Di de beber a diez camellos|Me casé con Isaac
María|Un ángel me visitó en Nazaret|Viajé a Belén|Soy la mamá de Jesús
`.trim().split('\n').map(r => r.split('|'));

// Memorama: personaje y lo que hizo
const PARES = [['Noé', 'El arca'], ['Moisés', 'El mar'], ['David', 'La honda'], ['José', 'La túnica'], ['Jonás', 'El pez'], ['Daniel', 'Los leones'], ['Eva', 'La serpiente'], ['Zaqueo', 'El árbol'], ['Jacob', 'La escalera'], ['Sansón', 'El cabello'], ['Pedro', 'La red'], ['Rebeca', 'El pozo']];
// Sopa de letras: sin acentos ni espacios, máximo 9 letras
const SOPAS = [['Génesis', ['ADAN', 'EVA', 'ABEL', 'NOE', 'ABRAHAM', 'SARA', 'ISAAC', 'JACOB']], ['Éxodo', ['MOISES', 'AARON', 'FARAON', 'EGIPTO', 'MANA', 'ZARZA', 'SINAI', 'VARA']], ['Jesús y sus amigos', ['JESUS', 'PEDRO', 'JUAN', 'ANDRES', 'FELIPE', 'TOMAS', 'MATEO', 'MARTA']], ['La iglesia', ['FE', 'AMOR', 'BIBLIA', 'ORAR', 'BAUTISMO', 'TEMPLO', 'HIMNO', 'PAZ']]];
