// DISCIPULADO. Cada renglón empieza con una señal:
//   @ cita bíblica (la app pone sola el texto)   # subtítulo   - punto de una lista   ? pregunta para pensar
//   sin señal: párrafo normal
const LECCIONES = [
['El pecado', '¿Qué es y por qué nos separa de Dios?', `
Pecar es hacer lo que Dios prohíbe, y también dejar de hacer lo bueno que sabemos que debemos hacer. No es solo lo que se ve: puede empezar en el corazón y en los pensamientos.
@1 Juan 3:4
@Santiago 4:17
# ¿Quién ha pecado?
Todos. Nadie llega a Dios porque sea mejor que los demás.
@Romanos 3:23
# ¿Qué provoca?
El pecado nos aparta de Dios, lastima a otros y termina en muerte. Pero el mismo versículo que da la mala noticia da también la buena.
@Isaías 59:2
@Romanos 6:23
# ¿Hay remedio?
Sí. Jesucristo murió para quitar nuestros pecados. Si los reconocemos delante de él, nos perdona y nos limpia.
@1 Juan 1:9
?¿Qué diferencia hay entre sentirse mal por lo que hice y reconocer que pequé contra Dios?
?¿Hay algo que hoy quieras confesarle a Dios?`],
['Un solo Dios', 'Por qué no creemos en tres personas', `
La base de nuestra fe es esta: hay un solo Dios. No tres dioses ni tres personas, sino uno, único e indivisible.
@Deuteronomio 6:4
@Isaías 44:6
@Marcos 12:29
# ¿Y el Padre, el Hijo y el Espíritu Santo?
Son maneras en que el mismo Dios se ha dado a conocer. Como Padre creó todas las cosas. En el Hijo vino a salvarnos hecho hombre. Como Espíritu Santo vive en los creyentes. Una persona puede ser papá, hijo y maestro sin ser tres personas; el ejemplo se queda corto, pero ayuda a entender.
@Malaquías 2:10
@2 Corintios 3:17
# ¿Cómo se manifestó?
@1 Timoteo 3:16
# Para platicar con respeto
Muchos cristianos sinceros creen en la Trinidad. Podemos explicar lo que creemos con la Biblia abierta, sin pelear y sin burlarnos.
@1 Pedro 3:15
?¿Cómo le explicarías a un amigo que Dios es uno solo?
?¿Qué cambia en tu oración al saber que hablas con un solo Dios?`],
['¿Quién es Jesús?', 'Dios verdadero, hecho hombre', `
Jesús no es solo un profeta ni un buen maestro. Creemos que es el único Dios, que se hizo hombre para salvarnos.
@Isaías 9:6
@Colosenses 2:9
# Verdadero hombre
Nació de la virgen María, tuvo hambre, se cansó, lloró y murió. Por eso se le llama Hijo del hombre, y cuando oraba, oraba como hombre.
@Lucas 1:35
@Juan 1:14
# Verdadero Dios
Perdonó pecados, calmó el mar y recibió adoración. Cuando Felipe le pidió ver al Padre, Jesús le contestó así:
@Juan 14:9
# Murió y resucitó
@1 Corintios 15:3-4
Su resurrección es nuestra esperanza: porque él vive, nosotros también viviremos.
?¿Por qué era necesario que Dios se hiciera hombre?
?Si alguien te pregunta quién es Jesús para ti, ¿qué le dirías?`],
['El arrepentimiento', 'El primer paso para volver a Dios', `
Arrepentirse no es solo sentir tristeza o llorar. Es cambiar de rumbo: reconocer el pecado, dejarlo y volverse a Dios.
@Hechos 3:19
@2 Corintios 7:10
# Cómo se ve en la vida diaria
- Reconozco lo que hice, sin culpar a otros.
- Se lo confieso a Dios en oración.
- Dejo lo que está mal, aunque me cueste.
- Pido perdón y reparo el daño cuando se puede.
@Proverbios 28:13
# ¿Y si vuelvo a caer?
No te escondas. Levántate, pide perdón y busca ayuda en tu pastor. Dios no desprecia un corazón humillado.
@Salmo 51:17
?¿Qué cosa sabes que tienes que dejar?
?¿Hay alguien a quien necesites pedirle perdón?`],
['¿Por qué me voy a bautizar?', 'El bautismo en agua', `
Jesús lo mandó, y la iglesia lo hizo desde el primer día. El bautismo es un acto de fe en la muerte y resurrección de Cristo, para perdón de los pecados.
@Marcos 16:16
@Hechos 2:38
# ¿Qué significa?
Entrar al agua representa morir al pecado y ser sepultado con Cristo. Salir del agua representa levantarse para vivir de una manera nueva.
@Romanos 6:3-4
# ¿Por qué por inmersión?
Porque se trata de una sepultura: el cuerpo entero entra al agua. Así fue bautizado el etíope: los dos bajaron al agua.
@Hechos 8:38
# ¿Quién se puede bautizar?
Quien cree en Jesucristo, se arrepiente y lo decide de corazón. Nadie se bautiza por quedar bien ni por presión.
@Hechos 8:36-37
?¿Por qué quieres bautizarte? Escríbelo con tus palabras.
?¿Qué parte de tu vida anterior quieres dejar en el agua?`],
['En el nombre de Jesucristo', 'Por qué se bautiza en un solo nombre', `
Jesús mandó bautizar "en el nombre del Padre, y del Hijo, y del Espíritu Santo". Fíjate que dice nombre, no nombres.
@Mateo 28:19
# ¿Cuál es ese nombre?
Padre, Hijo y Espíritu Santo son títulos. Los apóstoles, que oyeron el mandato de la boca de Jesús, lo obedecieron bautizando en el nombre de Jesucristo. Así aparece cada vez en el libro de los Hechos:
@Hechos 2:38
@Hechos 8:16
@Hechos 10:48
@Hechos 19:5
# ¿Por qué ese nombre?
Porque en él hay salvación, y porque la Biblia nos enseña a hacer todo en su nombre.
@Hechos 4:12
@Colosenses 3:17
@Filipenses 2:9-11
# ¿Y si ya me bautizaron de otra manera?
En Éfeso, Pablo encontró creyentes que ya tenían otro bautismo, y fueron bautizados en el nombre del Señor Jesús. Platica tu caso con el pastor.
?¿En qué nombre bautizaron los apóstoles?
?¿Qué significa para ti llevar el nombre de Jesús?`],
['Pasos para mi bautismo', 'Qué hacer antes, ese día y después', `
# Antes
- Ora y dile a Dios que quieres entregarle tu vida.
- Arrepiéntete y deja lo que sabes que está mal.
- Habla con el pastor. En esta app puedes escribirle desde Oración.
- Toma las lecciones y pregunta todo lo que no entiendas.
- Si eres menor de edad, platícalo con tus papás.
# Ese día
- Lleva ropa que no se transparente al mojarse, un cambio completo y una toalla.
- Llega temprano y con el corazón preparado en oración.
- El ministro va a pedirte que confieses tu fe. Luego te sumerge en el agua en el nombre de Jesucristo.
@Hechos 22:16
# Después
- Busca ser lleno del Espíritu Santo, si todavía no lo has recibido.
- Congrégate, ora y lee la Biblia cada día.
- Busca en qué servir.
El bautismo no es la meta: es el comienzo.
@Hechos 2:41-42
?¿Cuál de estos pasos ya diste y cuál te falta?
?¿A quién te gustaría invitar ese día?`],
['El Espíritu Santo', 'La promesa es también para ti', `
El Espíritu Santo es Dios mismo viviendo en nosotros. No es una fuerza ni un premio para unos cuantos: es una promesa para todos los que Dios llama.
@Joel 2:28
@Hechos 2:39
# ¿Cómo sé que lo recibí?
En el libro de los Hechos, cuando los creyentes recibieron el Espíritu Santo, hablaron en otras lenguas. Creemos que esa señal sigue hoy.
@Hechos 2:4
@Hechos 10:45-46
@Hechos 19:6
# ¿Para qué lo da?
Para tener poder y testificar, y para que nuestro carácter cambie. Las lenguas son la señal; el fruto se ve en cómo tratamos a los demás.
@Hechos 1:8
@Gálatas 5:22-23
# ¿Cómo lo busco?
Arrepentido, con fe, orando y alabando. Dios lo da a quienes se lo piden. Si no llega el primer día, no te desanimes ni finjas: sigue buscando.
@Lucas 11:13
?¿Qué fruto del Espíritu te hace más falta?
?¿Has pedido el Espíritu Santo? ¿Cómo ha sido?`],
['Oración, ayuno y Biblia', 'Lo que mantiene viva la fe', `
Un árbol que no se riega se seca. El creyente necesita hablar con Dios y escuchar su Palabra.
# La oración
Puedes orar en cualquier lugar, con tus propias palabras. Da gracias, pide perdón, pide por otros y también por ti.
@Filipenses 4:6-7
@1 Tesalonicenses 5:17
# El ayuno
Es dejar de comer por un tiempo para buscar a Dios. No es para presumirlo ni para bajar de peso. Si estás enfermo, embarazada, tomas medicina, eres menor de edad o batallas con la comida, no ayunes: puedes apartar otra cosa, como el celular, y dedicar ese tiempo a orar.
@Mateo 6:17-18
# La Biblia
Empieza por el Evangelio de Juan, un capítulo por día. Pregúntate: ¿qué dice?, ¿qué me enseña de Dios?, ¿qué tengo que hacer?
@Salmo 119:105
@2 Timoteo 3:16-17
?¿A qué hora del día puedes orar sin distracciones?
?¿Qué fue lo último que leíste en la Biblia que te ayudó?`],
['La santidad', 'Cómo se comporta un hijo de Dios', `
Santo quiere decir apartado para Dios. No nos portamos bien para que Dios nos ame: nos portamos diferente porque ya nos amó.
@1 Pedro 1:15-16
@Hebreos 12:14
# En lo que digo
Sin mentiras, chismes, groserías ni burlas.
@Efesios 4:29
# En cómo trato a los demás
Respeto en la casa, en la escuela y en el trabajo. El hombre que grita o golpea a su familia no está viviendo en santidad.
@Efesios 4:31-32
# En mi cuerpo
Nuestro cuerpo es templo del Espíritu Santo: nos apartamos de la inmoralidad sexual, la borrachera y las drogas. El matrimonio se honra.
@1 Corintios 6:19-20
@Hebreos 13:4
# En lo que veo y escucho
@Filipenses 4:8
# Cuidado con el orgullo
La santidad no es para sentirnos mejores que otros. Sin amor, no sirve de nada.
@1 Corintios 13:1-2
?¿En qué área te cuesta más vivir diferente?
?¿Quién te puede ayudar a mantenerte firme?`],
['La vestimenta', 'Vestir con decoro y sencillez', `
Dios mira el corazón. Pero lo que hay en el corazón también se nota por fuera, y la manera de vestir es parte de nuestro testimonio.
@1 Samuel 16:7
# Decoro y modestia
La Biblia pide ropa decorosa, sin ostentación, y que el mejor adorno sea el carácter.
@1 Timoteo 2:9-10
@1 Pedro 3:3-4
# Hombre y mujer
Las iglesias apostólicas enseñan a guardar la diferencia entre el vestir del hombre y el de la mujer.
@Deuteronomio 22:5
# También para los hombres
La modestia no es asunto solo de las hermanas. El varón también viste con decoro, se presenta limpio y cuida sus ojos y su trato.
@Mateo 5:28
# Con amor
A quien nos visita se le recibe con cariño, venga como venga. Nadie debe avergonzar a otro por su ropa: Dios va enseñando a cada uno.
@Santiago 2:2-4
Los detalles pueden variar de una congregación a otra. Pregúntale al pastor cómo se practica en nuestra iglesia.
?¿Qué dice de mí mi manera de vestir?
?¿Cómo puedo recibir bien a alguien que viene por primera vez?`],
['El velo', 'La enseñanza de 1 Corintios 11', `
En nuestras iglesias, la hermana cubre su cabeza con el velo al orar y en el culto. La enseñanza viene de una carta de Pablo.
@1 Corintios 11:3-5
# ¿Qué representa?
Es señal de respeto al orden que Dios puso y de reverencia al presentarse delante de él. Pablo menciona también a los ángeles.
@1 Corintios 11:10
# ¿Y los varones?
El varón ora con la cabeza descubierta.
@1 Corintios 11:7
# ¿La mujer vale menos?
De ninguna manera. En el mismo capítulo Pablo aclara que ninguno existe sin el otro, y que todo viene de Dios. En aquella iglesia las mujeres también oraban y profetizaban.
@1 Corintios 11:11-12
# Con entendimiento
El velo no es un adorno ni un amuleto. Se usa por convicción, no por costumbre ni por miedo. Otras iglesias entienden este pasaje de otra manera, y las tratamos con respeto. Si tienes dudas sobre cuándo usarlo, pregunta al pastor o a una hermana de experiencia.
?¿Qué significa para ti presentarte con reverencia delante de Dios?
?¿Qué te gustaría preguntarle al pastor sobre este tema?`],
['La iglesia', 'Congregarse, la Santa Cena y las ofrendas', `
La iglesia no es el edificio: son las personas que Cristo compró con su sangre. Nadie crece solo.
@Hebreos 10:24-25
@1 Corintios 12:27
# La Santa Cena
Con el pan recordamos el cuerpo de Cristo, y con la copa, su sangre. La toman los miembros bautizados, después de examinar su corazón.
@1 Corintios 11:26-28
# El lavatorio de pies
Jesús lavó los pies de sus discípulos. Lo hacemos para recordar que estamos para servirnos.
@Juan 13:14-15
# Diezmos y ofrendas
Son para sostener la obra y ayudar. Se dan con alegría y voluntad, nunca por presión ni para comprar una bendición.
@2 Corintios 9:7
@Malaquías 3:10
# Servir
Todos tenemos algo que aportar: cantar, enseñar, limpiar, visitar o recibir a la gente.
@1 Pedro 4:10
?¿Qué te anima a congregarte?
?¿En qué te gustaría servir?`],
['Cuando hay enfermedad', 'Dios sana, y también usa a los médicos', `
Creemos que Dios tiene poder para sanar hoy. Cuando un hermano está enfermo, la iglesia ora por él y los ministros lo ungen con aceite en el nombre del Señor.
@Santiago 5:14-15
@Isaías 53:4-5
# ¿Está mal ir al doctor?
No. Orar y atenderse no se contradicen. Lucas, compañero de Pablo, era médico. No dejes un tratamiento ni una medicina sin hablarlo con tu doctor.
@Colosenses 4:14
# ¿Y si Dios no sana?
No significa que te falte fe ni que Dios te haya olvidado. Pablo pidió tres veces que se le quitara una dolencia, y Dios le dio gracia para llevarla.
@2 Corintios 12:8-9
# Acompañar
Visitar, llamar, llevar comida y escuchar también es servir a Dios. Si la tristeza es muy fuerte, busca al pastor y también ayuda profesional.
@Mateo 25:36
?¿Por quién enfermo puedes orar hoy?
?¿A quién podrías visitar o llamar esta semana?`],
['La venida del Señor', 'Nuestra esperanza', `
Jesús prometió volver por su iglesia. Los que murieron en Cristo resucitarán, y los que estemos vivos seremos transformados.
@Juan 14:2-3
@1 Tesalonicenses 4:16-17
# ¿Cuándo será?
Nadie sabe el día ni la hora. No creas a quien ponga fechas.
@Mateo 24:36
# ¿Qué hay después?
La Biblia enseña que habrá resurrección y juicio, y que Dios hará cielo nuevo y tierra nueva, donde no habrá muerte ni dolor.
@Juan 5:28-29
@Apocalipsis 21:4
# ¿Cómo esperamos?
No con miedo, sino preparados: amando, trabajando, sirviendo y hablando de Cristo a otros.
@Tito 2:12-13
?Si el Señor viniera hoy, ¿qué quisieras tener arreglado?
?¿A quién te gustaría hablarle de Jesús?`]
];
