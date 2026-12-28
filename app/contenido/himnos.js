// HIMNOS de dominio público: se publicaron antes de 1929 o sus autores murieron hace más de cien años.
// No agregues aquí la letra de cantos recientes: tienen derechos de autor. Para esos usa CANTOS, que abre el video.
const HIMNOS = [
['¡Oh, qué amigo nos es Cristo!', 'Versión de Leandro Garza Mora, 1908', `¡Oh, qué amigo nos es Cristo!
Él llevó nuestro dolor,
y nos manda que llevemos
todo a Dios en oración.
¿Vive el hombre desprovisto
de paz, gozo y santo amor?
Esto es porque no llevamos
todo a Dios en oración.

¿Vives débil y cargado
de cuidados y temor?
A Jesús, refugio eterno,
dile todo en oración.
¿Te desprecian tus amigos?
Cuéntaselo en oración:
en sus brazos de amor tierno
paz tendrá tu corazón.

Jesucristo es nuestro amigo;
de esto prueba nos mostró,
pues sufrió el cruel castigo
que el culpable mereció.
El castigo de su pueblo
en su muerte él sufrió;
Cristo es un amigo eterno,
¡solo en él confío yo!`],
['Hay poder en Jesús', 'Versión de D. A. Mata, en Himnos de Gloria, 1921', `¿Quieres ser salvo de toda maldad?
Tan solo hay poder en mi Jesús.
¿Quieres vivir y gozar santidad?
Tan solo hay poder en Jesús.

Coro
Hay poder, poder, sin igual poder
en Jesús, quien murió;
hay poder, poder, sin igual poder
en la sangre que él vertió.

¿Quieres ser libre de orgullo y pasión?
Tan solo hay poder en mi Jesús.
¿Quieres vencer toda cruel tentación?
Tan solo hay poder en Jesús.

¿Quieres servir a tu Rey y Señor?
Tan solo hay poder en mi Jesús.
Ven, y ser salvo podrás en su amor,
tan solo hay poder en Jesús.`],
['Hay un precioso manantial', 'Versión de M. N. Hutchinson, siglo XIX', `Hay un precioso manantial
de sangre de Emanuel,
que purifica a cada cual
que se sumerge en él.

El malhechor se convirtió
muriendo en una cruz;
al ver la fuente en que lavó
sus culpas por Jesús.

Y yo también, mi pobre ser
allí logré lavar;
la gloria de su gran poder
me gozo en ensalzar.

¡Eterna fuente carmesí!
¡Raudal de puro amor!
Se lavará por siempre en ti
el pueblo del Señor.`],
['Tal como soy', 'Versión de Tomás M. Westrup (murió en 1909)', `Tal como soy de pecador,
sin más confianza que tu amor,
ya que me llamas, acudí:
Cordero de Dios, heme aquí.

Tal como soy, buscando paz
en mi desgracia y mal tenaz,
conflicto grande siento en mí:
Cordero de Dios, heme aquí.

Tal como soy, me acogerás;
perdón y alivio me darás,
pues tu promesa ya creí:
Cordero de Dios, heme aquí.

Tal como soy, tu compasión
vencido ha toda oposición;
ya pertenezco solo a ti:
Cordero de Dios, heme aquí.`],
['Roca de la eternidad', 'Versión de Tomás M. Westrup (murió en 1909)', `Roca de la eternidad,
fuiste abierta tú por mí;
sé mi escondedero fiel;
solo encuentro paz en ti,
rico, limpio manantial
en el cual lavado fui.

Aunque sea siempre fiel,
aunque llore sin cesar,
del pecado no podré
justificación lograr;
solo en ti, teniendo fe,
deuda tal podré pagar.

Mientras haya de vivir,
y al instante de expirar,
cuando vaya a responder
en tu augusto tribunal,
sé mi escondedero fiel,
Roca de la eternidad.`],
['Dulce oración', 'Versión de Juan B. Cabrera (murió en 1916)', `Dulce oración, dulce oración,
de toda influencia mundanal
elevas tú mi corazón
al tierno Padre celestial.
¡Oh, cuántas veces tuve en ti
auxilio en ruda tentación,
y cuántos bienes recibí
mediante ti, dulce oración!

Dulce oración, dulce oración,
al trono excelso de bondad
tú llevarás mi petición
a Dios, que escucha con piedad.
Por fe espero recibir
la gran divina bendición,
y siempre a mi Señor servir
por tu virtud, dulce oración.

Dulce oración, dulce oración,
que aliento y gozo al alma das;
en esta tierra de aflicción
consuelo siempre me serás.
Hasta el momento en que veré
las puertas francas de Sion,
entonces me despediré,
feliz, de ti, dulce oración.`],
['Castillo fuerte', 'Martín Lutero, versión de Juan B. Cabrera (murió en 1916)', `Castillo fuerte es nuestro Dios,
defensa y buen escudo;
con su poder nos librará
en este trance agudo.
Con furia y con afán
acósanos Satán;
por armas deja ver
astucia y gran poder;
cual él no hay en la tierra.

Nuestro valor es nada aquí,
con él todo es perdido;
mas por nosotros pugnará
de Dios el Escogido.
¿Sabéis quién es? Jesús,
el que venció en la cruz,
Señor de Sabaoth;
y pues él solo es Dios,
él triunfa en la batalla.

Aunque estén demonios mil
prontos a devorarnos,
no temeremos, porque Dios
sabrá aún prosperarnos.
Que muestre su vigor
Satán, y su furor
dañarnos no podrá,
pues condenado es ya
por la Palabra santa.`],
['Firmes y adelante', 'Versión de Juan B. Cabrera (murió en 1916)', `Firmes y adelante,
huestes de la fe,
sin temor alguno,
que Jesús nos ve.
Jefe soberano,
Cristo al frente va,
y la regia enseña
tremolando está.

Coro
Firmes y adelante,
huestes de la fe,
sin temor alguno,
que Jesús nos ve.

Al sagrado nombre
de nuestro adalid
tiembla el enemigo
y huye de la lid.
Nuestra es la victoria,
dad a Dios loor,
y óigalo el averno
lleno de pavor.

Muévese potente
la Iglesia de Dios;
de los ya gloriosos
marchamos en pos.
Somos solo un cuerpo,
y uno es el Señor,
una la esperanza
y uno nuestro amor.

Tronos y coronas
pueden perecer;
de Jesús la Iglesia
constante ha de ser.
Nada en contra suya
prevalecerá,
porque la promesa
nunca faltará.`],
['A Jesucristo ven sin tardar', 'Versión de Juan B. Cabrera (murió en 1916)', `A Jesucristo ven sin tardar,
que entre nosotros hoy él está,
y te convida con dulce afán,
tierno diciendo: Ven.

Coro
¡Oh, cuán grata nuestra reunión,
cuando allá, Señor, en tu mansión,
contigo estemos en comunión,
gozando eterno bien!

Piensa que él solo puede colmar
tu triste pecho de gozo y paz;
y porque anhela tu bienestar,
vuelve a decirte: Ven.

Su voz escucha sin vacilar,
y grato acepta lo que hoy te da;
tal vez mañana no habrá lugar;
no te detengas, ven.`],
['Noche de paz', 'Versión de Federico Fliedner (murió en 1901)', `¡Noche de paz, noche de amor!
Todo duerme en derredor.
Entre los astros que esparcen su luz,
bella, anunciando al niñito Jesús,
brilla la estrella de paz.

¡Noche de paz, noche de amor!
Oye humilde el fiel pastor
coros celestes que anuncian salud,
gracias y glorias en gran plenitud,
por nuestro buen Redentor.

¡Noche de paz, noche de amor!
Ved qué bello resplandor
luce en el rostro del niño Jesús,
en el pesebre, del mundo la luz,
astro de eterno fulgor.`]
];
// Cantos con derechos de autor o sin fecha segura: se buscan en YouTube
const CANTOS = ['Preciosa sangre', 'Inmolado', 'Solo de Jesús la sangre', 'Cuán grande es él', 'Más allá del sol', 'Cuando allá se pase lista', 'Yo tengo un amigo que me ama', 'Alabaré'];
