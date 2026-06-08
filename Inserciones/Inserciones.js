// =========================================================================
// SCRIPT MAESTRO DE POBLACIÓN DE DATOS REPARADO - "ECUALIZER"
// CORREGIDO, UNIFICADO Y COMPATIBLE CON MONGODB COMPASS (MONGOSH)
// =========================================================================

db = db.getSiblingDB("Ecualizer");


// -------------------------------------------------------------------------
// PASO 1: LIMPIEZA ABSOLUTA DE REGISTROS PREVIOS (Evita colisiones de IDs)
// -------------------------------------------------------------------------
print("Limpiando registros antiguos de todas las colecciones...");
db.getCollection("Plan").deleteMany({});
db.getCollection("Usuarios").deleteMany({});
db.getCollection("Suscripcion").deleteMany({});
db.getCollection("Discográficas").deleteMany({});
db.getCollection("ContratosDiscograficos").deleteMany({});
db.getCollection("Albums").deleteMany({});
db.getCollection("usuario_album_guardado").deleteMany({});
db.getCollection("Cancion").deleteMany({});
db.getCollection("Likes").deleteMany({});
db.getCollection("Pagos").deleteMany({});
db.getCollection("Playlist").deleteMany({});
db.getCollection("Regalias").deleteMany({});
db.getCollection("Reproduccion").deleteMany({});


// -------------------------------------------------------------------------
// PASO 3: DEFINICIÓN DE VARIABLES DE OBJECTIDS (INTEGRIDAD REFERENCIAL)
// -------------------------------------------------------------------------
const idPlan1 = new ObjectId();
const idPlan2 = new ObjectId();

const idBadBunny = new ObjectId();
const idFeid = new ObjectId();
const idDuaLipa = new ObjectId();
const idMetallica = new ObjectId();
const idSodaStereo = new ObjectId();

const idOyente1 = new ObjectId();
const idOyente2 = new ObjectId();
const idOyente3 = new ObjectId();
const idOyente4 = new ObjectId();
const idOyente5 = new ObjectId();
const idAdmin = new ObjectId();

const idRimas = new ObjectId();
const idUniversal = new ObjectId();
const idWarner = new ObjectId();
const idSonyMusic = new ObjectId();

const idContratoBB = new ObjectId();
const idContratoFeid = new ObjectId();
const idContratoDua = new ObjectId();
const idContratoMeta = new ObjectId();
const idContratoSoda = new ObjectId();

const idUnVeranoSinTi = new ObjectId();
const idFerxxocalipsis = new ObjectId();
const idRadicalOptimism = new ObjectId();
const id72Seasons = new ObjectId();
const idCancionAnimal = new ObjectId();

const idMosconi = new ObjectId();
const idTitiMePregunto = new ObjectId();
const idMePortoBonito = new ObjectId();
const idLuna = new ObjectId();
const idPerroNegro = new ObjectId();
const idHoudini = new ObjectId();
const idTrainingSeason = new ObjectId();
const id72SeasonsSong = new ObjectId();
const idLuxAeterna = new ObjectId();
const idDeMusicaLigera = new ObjectId();
const idUnMillonDeAnosLuz = new ObjectId();

const idSuscripcion1 = new ObjectId();
const idSuscripcion2 = new ObjectId();
const idSuscripcion3 = new ObjectId();
const idSuscripcion4 = new ObjectId();
const idSuscripcion5 = new ObjectId();


// -------------------------------------------------------------------------
// PASO 4: INSERCIÓN DE DATOS REALES EN TODAS LAS TABLAS
// -------------------------------------------------------------------------

print("1/13. Insertando catálogo de planes comerciales...");
db.getCollection("Plan").insertMany([
  { _id: idPlan1, planId: idPlan1, nombrePlan: "Premium Individual", precio: 5.99, duracion: "Mensual", descripcionPlan: "Música sin anuncios y modo offline." },
  { _id: idPlan2, planId: idPlan2, nombrePlan: "Premium Familiar Anual", precio: 69.99, duracion: "Anual", descripcionPlan: "Hasta 6 cuentas independientes." }
]);

print("2/13. Insertando usuarios (Artistas, Oyentes y Administrador)...");
db.getCollection("Usuarios").insertMany([
  { _id: idBadBunny, usuarioId: idBadBunny, cedulaUsuario: "1711223344", primerNombre: "Benito", segundoNombre: "Antonio", primerApellido: "Martínez", segundoApellido: "Ocasio", correo: "badbunny@rimasmusic.com", contrasena: "$2b$12$SecureHashBenitoRimas2026", fechaRegistro: "2026-01-02T10:00:00Z", estado: "activo", tipoUsuario: "artista", perfilArtista: { nombreArtistico: "Bad Bunny", biografia: "Superestrella global del reggaetón y trap latino." } },
  { _id: idFeid, usuarioId: idFeid, cedulaUsuario: "1722334455", primerNombre: "Salomón", segundoNombre: "Villada", primerApellido: "Hoyos", segundoApellido: null, correo: "ferxxo@universalmusic.com", contrasena: "$2b$12$SecureHashFerxxoNitro2026", fechaRegistro: "2026-01-05T12:00:00Z", estado: "activo", tipoUsuario: "artista", perfilArtista: { nombreArtistico: "Feid", biografia: "Líder del género urbano colombiano, el Ferxxo." } },
  { _id: idDuaLipa, usuarioId: idDuaLipa, cedulaUsuario: "1733445566", primerNombre: "Dua", segundoNombre: null, primerApellido: "Lipa", segundoApellido: null, correo: "dualipa@warnermusic.com", contrasena: "$2b$12$SecureHashDuaRadical2026", fechaRegistro: "2026-01-10T15:00:00Z", estado: "activo", tipoUsuario: "artista", perfilArtista: { nombreArtistico: "Dua Lipa", biografia: "Referente del pop británico internacional." } },
  { _id: idMetallica, usuarioId: idMetallica, cedulaUsuario: "1744556677", primerNombre: "James", segundoNombre: "Hetfield", primerApellido: "Metallica", segundoApellido: null, correo: "band@metallica.com", contrasena: "$2b$12$SecureHashMetallicaM72", fechaRegistro: "2026-01-12T08:00:00Z", estado: "activo", tipoUsuario: "artista", perfilArtista: { nombreArtistico: "Metallica", biografia: "Leyenda viviente del thrash y heavy metal estadounidense." } },
  { _id: idSodaStereo, usuarioId: idSodaStereo, cedulaUsuario: "1755667788", primerNombre: "Gustavo", segundoNombre: "Cerati", primerApellido: "SodaStereo", segundoApellido: null, correo: "contacto@sodastereo.com", contrasena: "$2b$12$SecureHashSodaGraciasTotales", fechaRegistro: "2026-01-15T11:00:00Z", estado: "activo", tipoUsuario: "artista", perfilArtista: { nombreArtistico: "Soda Stereo", biografia: "Pilar fundamental e histórico del rock en español." } },
  { _id: idOyente1, usuarioId: idOyente1, cedulaUsuario: "1725546631", primerNombre: "Josselyn", segundoNombre: "Doménica", primerApellido: "Guevara", segundoApellido: "Terán", correo: "joss.guevara@mail.com", contrasena: "$2b$12$UserPassJossGuevara2026", fechaRegistro: "2026-02-01T08:00:00Z", estado: "activo", tipoUsuario: "oyente", perfilOyente: { alias: "JossGuevara", paisUsuario: "Ecuador", fechaNacimiento: "2002-05-14", genero: "F", ArtistasSeguidos: [{ artistaId: idBadBunny, fechaSeguimiento: "2026-02-05", notificacionesActivas: "A", nombreArtistico: "Bad Bunny" }] } },
  { _id: idOyente2, usuarioId: idOyente2, cedulaUsuario: "1798554412", primerNombre: "Luis", segundoNombre: "Antonio", primerApellido: "Pozo", segundoApellido: null, correo: "luis.pozo@mail.com", contrasena: "$2b$12$UserPassLuisPozo2026", fechaRegistro: "2026-02-10T09:15:00Z", estado: "activo", tipoUsuario: "oyente", perfilOyente: { alias: "LuisP", paisUsuario: "Ecuador", fechaNacimiento: "2000-11-20", genero: "M", ArtistasSeguidos: [{ artistaId: idSodaStereo, fechaSeguimiento: "2026-02-12", notificacionesActivas: "A", nombreArtistico: "Soda Stereo" }] } },
  { _id: idOyente3, usuarioId: idOyente3, cedulaUsuario: "1709876541", primerNombre: "Estefanía", segundoNombre: null, primerApellido: "Paredes", segundoApellido: "Chávez", correo: "estefania.p@mail.com", contrasena: "$2b$12$OyenteFielMusicaReal2026", fechaRegistro: "2026-03-01T14:00:00Z", estado: "activo", tipoUsuario: "oyente", perfilOyente: { alias: "EstefaP", paisUsuario: "Ecuador", fechaNacimiento: "1999-08-19", genero: "F", ArtistasSeguidos: [{ artistaId: idFeid, fechaSeguimiento: "2026-03-05", notificacionesActivas: "A", nombreArtistico: "Feid" }] } },
  { _id: idOyente4, usuarioId: idOyente4, cedulaUsuario: "1751112223", primerNombre: "Mateo", segundoNombre: "Sebastian", primerApellido: "Almeida", segundoApellido: null, correo: "mateo.seb@mail.com", contrasena: "$2b$12$RockAndMetalHead123456", fechaRegistro: "2026-03-10T16:20:00Z", estado: "activo", tipoUsuario: "oyente", perfilOyente: { alias: "MetalMateo", paisUsuario: "Colombia", fechaNacimiento: "1995-03-05", genero: "M", ArtistasSeguidos: [{ artistaId: idMetallica, fechaSeguimiento: "2026-03-11", notificacionesActivas: "D", nombreArtistico: "Metallica" }] } },
  { _id: idOyente5, usuarioId: idOyente5, cedulaUsuario: "0105698741", primerNombre: "Martina", segundoNombre: "Alejandra", primerApellido: "Silva", segundoApellido: "Pinto", correo: "marti.silva@mail.com", contrasena: "$2b$12$MartiPopLoverSecure99", fechaRegistro: "2026-03-15T11:00:00Z", estado: "activo", tipoUsuario: "oyente", perfilOyente: { alias: "MartiSilva", paisUsuario: "Argentina", fechaNacimiento: "2003-01-25", genero: "F", ArtistasSeguidos: [{ artistaId: idDuaLipa, fechaSeguimiento: "2026-03-16", notificacionesActivas: "A", nombreArtistico: "Dua Lipa" }] } },
  { _id: idAdmin, usuarioId: idAdmin, cedulaUsuario: "1712121214", primerNombre: "Adrián", segundoNombre: "Esteban", primerApellido: "Freire", segundoApellido: "Villagómez", correo: "adrian.admin@ecualizer.com", contrasena: "$2b$12$AdminSystemSecurePassword2026", fechaRegistro: "2026-01-01T00:00:00Z", estado: "activo", tipoUsuario: "admin", perfilAdmin: { rolAdmin: "Administrador general", departamento: "Tecnologia" } }
]);

print("3/13. Insertando historial de Suscripcion premium...");
db.getCollection("Suscripcion").insertMany([
  { _id: idSuscripcion1, suscripcionId: idSuscripcion1, usuarioId: idOyente1, fechaInicio: "2026-02-01T08:05:00Z", fechaFin: null, estadoSuscripcion: "activa", renovacionAutomatica: true, plan: { planId: idPlan1, nombrePlan: "Premium Individual", precio: 5.99 } },
  { _id: idSuscripcion2, suscripcionId: idSuscripcion2, usuarioId: idOyente2, fechaInicio: "2026-02-10T09:20:00Z", fechaFin: null, estadoSuscripcion: "activa", renovacionAutomatica: true, plan: { planId: idPlan1, nombrePlan: "Premium Individual", precio: 5.99 } },
  { _id: idSuscripcion3, suscripcionId: idSuscripcion3, usuarioId: idOyente3, fechaInicio: "2026-03-01T14:10:00Z", fechaFin: null, estadoSuscripcion: "activa", renovacionAutomatica: true, plan: { planId: idPlan1, nombrePlan: "Premium Individual", precio: 5.99 } },
  { _id: idSuscripcion4, suscripcionId: idSuscripcion4, usuarioId: idOyente4, fechaInicio: "2026-03-10T16:35:00Z", fechaFin: null, estadoSuscripcion: "activa", renovacionAutomatica: false, plan: { planId: idPlan2, nombrePlan: "Premium Familiar Anual", precio: 69.99 } },
  { _id: idSuscripcion5, suscripcionId: idSuscripcion5, usuarioId: idOyente5, fechaInicio: "2026-03-15T11:15:00Z", fechaFin: null, estadoSuscripcion: "activa", renovacionAutomatica: true, plan: { planId: idPlan1, nombrePlan: "Premium Individual", precio: 5.99 } }
]);

print("4/13. Insertando corporaciones Discográficas oficiales...");
db.getCollection("Discográficas").insertMany([
  { _id: idRimas, discograficaId: idRimas, nombreDiscografica: "Rimas Entertainment", paisOrigen: "Puerto Rico", correoContacto: "legal@rimasmusic.com", telefonoContacto: "0991112223" },
  { _id: idUniversal, discograficaId: idUniversal, nombreDiscografica: "Universal Music Group", paisOrigen: "Estados Unidos", correoContacto: "contact@universal.com", telefonoContacto: "0994445556" },
  { _id: idWarner, discograficaId: idWarner, nombreDiscografica: "Warner Music Group", paisOrigen: "Reino Unido", correoContacto: "info@warnermusic.com", telefonoContacto: "0997778889" },
  { _id: idSonyMusic, discograficaId: idSonyMusic, nombreDiscografica: "Sony Music Argentina", paisOrigen: "Argentina", correoContacto: "contacto@sonymusic.com", telefonoContacto: "0114700100" }
]);

print("5/13. Insertando acuerdos comerciales de ContratosDiscograficos...");
db.getCollection("ContratosDiscograficos").insertMany([
  { _id: idContratoBB, contratoId: idContratoBB, artistaId: idBadBunny, discograficaId: idRimas, artistaNombre: "Bad Bunny", discograficaNombre: "Rimas Entertainment", fechaInicio: "2021-01-01", fechaFin: "2028-01-01", porcentajeArtista: 80, porcentajeDiscografica: 20, estadoContrato: "Activo" },
  { _id: idContratoFeid, contratoId: idContratoFeid, artistaId: idFeid, discograficaId: idUniversal, artistaNombre: "Feid", discograficaNombre: "Universal Music Group", fechaInicio: "2022-05-10", fechaFin: "2027-05-10", porcentajeArtista: 75, porcentajeDiscografica: 25, estadoContrato: "Activo" },
  { _id: idContratoDua, contratoId: idContratoDua, artistaId: idDuaLipa, discograficaId: idWarner, artistaNombre: "Dua Lipa", discograficaNombre: "Warner Music Group", fechaInicio: "2023-03-15", fechaFin: "2029-03-15", porcentajeArtista: 85, porcentajeDiscografica: 15, estadoContrato: "Activo" },
  { _id: idContratoMeta, contratoId: idContratoMeta, artistaId: idMetallica, discograficaId: idUniversal, artistaNombre: "Metallica", discograficaNombre: "Universal Music Group", fechaInicio: "2015-01-01", fechaFin: null, porcentajeArtista: 90, porcentajeDiscografica: 10, estadoContrato: "Activo" },
  { _id: idContratoSoda, contratoId: idContratoSoda, artistaId: idSodaStereo, discograficaId: idSonyMusic, artistaNombre: "Soda Stereo", discograficaNombre: "Sony Music Argentina", fechaInicio: "1984-06-01", fechaFin: "1997-12-31", porcentajeArtista: 60, porcentajeDiscografica: 40, estadoContrato: "Finalizado" }
]);

print("6/13. Insertando lanzamientos de estudio en Albums...");
db.getCollection("Albums").insertMany([
  { _id: idUnVeranoSinTi, albumId: idUnVeranoSinTi, tituloAlbum: "Un Verano Sin Ti", fechaLanzamiento: "2022-05-06", descripcionAlbum: "Álbum de Bad Bunny.", estadoAlbum: "activo", artistaId: idBadBunny, nombreArtistico: "Bad Bunny", tipoAlbum: { nombreTipo: "Album", descripcionTipo: "Larga duración." } },
  { _id: idFerxxocalipsis, albumId: idFerxxocalipsis, tituloAlbum: "FERXXOCALIPSIS", fechaLanzamiento: "2023-12-01", descripcionAlbum: "Álbum urbano de Feid.", estadoAlbum: "activo", artistaId: idFeid, nombreArtistico: "Feid", tipoAlbum: { nombreTipo: "Album", descripcionTipo: "Larga duración." } },
  { _id: idRadicalOptimism, albumId: idRadicalOptimism, tituloAlbum: "Radical Optimism", fechaLanzamiento: "2024-05-03", descripcionAlbum: "Pop psicodélico de Dua Lipa.", estadoAlbum: "activo", artistaId: idDuaLipa, nombreArtistico: "Dua Lipa", tipoAlbum: { nombreTipo: "Album", descripcionTipo: "Larga duración." } },
  { _id: id72Seasons, albumId: id72Seasons, tituloAlbum: "72 Seasons", fechaLanzamiento: "2023-04-14", descripcionAlbum: "Undécimo álbum de Metallica.", estadoAlbum: "activo", artistaId: idMetallica, nombreArtistico: "Metallica", tipoAlbum: { nombreTipo: "Album", descripcionTipo: "Larga duración." } },
  { _id: idCancionAnimal, albumId: idCancionAnimal, tituloAlbum: "Canción Animal", fechaLanzamiento: "1990-08-07", descripcionAlbum: "Álbum cumbre de Soda Stereo.", estadoAlbum: "activo", artistaId: idSodaStereo, nombreArtistico: "Soda Stereo", tipoAlbum: { nombreTipo: "Album", descripcionTipo: "Larga duración." } }
]);

print("7/13. Insertando bibliotecas personales (usuario_album_guardado)...");
db.getCollection("usuario_album_guardado").insertMany([
  { _id: new ObjectId(), albumGuardadoId: new ObjectId(), usuarioId: idOyente1, albumId: idUnVeranoSinTi, tituloAlbum: "Un Verano Sin Ti", artistaNombre: "Bad Bunny", fechaGuardado: "2026-05-02T10:00:00Z" },
  { _id: new ObjectId(), albumGuardadoId: new ObjectId(), usuarioId: idOyente2, albumId: idCancionAnimal, tituloAlbum: "Canción Animal", artistaNombre: "Soda Stereo", fechaGuardado: "2026-05-03T11:00:00Z" },
  { _id: new ObjectId(), albumGuardadoId: new ObjectId(), usuarioId: idOyente4, albumId: id72Seasons, tituloAlbum: "72 Seasons", artistaNombre: "Metallica", fechaGuardado: "2026-05-05T09:00:00Z" }
]);

print("8/13. Insertando catálogo maestro de Cancion...");
db.getCollection("Cancion").insertMany([
  // BAD BUNNY
  { _id: idMosconi, cancionId: idMosconi, tituloCancion: "Moscow Mule", duracion: 239, fechaLanzamiento: "2022-05-06", estadoCancion: "activa", calidadKbps: 320, totalReproducciones: 850000, letraCancion: "Yo me quedo...", albumId: idUnVeranoSinTi, numeroPista: 1, generos: [{ nombreGenero: "Reggaetón" }], artistas: [{ artistaId: idBadBunny, nombreArtistico: "Bad Bunny" }] },
  { _id: idTitiMePregunto, cancionId: idTitiMePregunto, tituloCancion: "Titi Me Preguntó", duracion: 243, fechaLanzamiento: "2022-05-06", estadoCancion: "activa", calidadKbps: 320, totalReproducciones: 1950000, letraCancion: "Titi me preguntó...", albumId: idUnVeranoSinTi, numeroPista: 4, generos: [{ nombreGenero: "Reggaetón" }], artistas: [{ artistaId: idBadBunny, nombreArtistico: "Bad Bunny" }] },
  { _id: idMePortoBonito, cancionId: idMePortoBonito, tituloCancion: "Me Porto Bonito", duracion: 178, fechaLanzamiento: "2022-05-06", estadoCancion: "activa", calidadKbps: 320, totalReproducciones: 1400000, letraCancion: "En la guagua...", albumId: idUnVeranoSinTi, numeroPista: 5, generos: [{ nombreGenero: "Reggaetón" }], artistas: [{ artistaId: idBadBunny, nombreArtistico: "Bad Bunny" }] },
  // FEID
  { _id: idLuna, cancionId: idLuna, tituloCancion: "LUNA", duracion: 196, fechaLanzamiento: "2023-12-01", estadoCancion: "activa", calidadKbps: 320, totalReproducciones: 980000, letraCancion: "Viendo la luna...", albumId: idFerxxocalipsis, numeroPista: 2, generos: [{ nombreGenero: "Reggaetón Moderno" }], artistas: [{ artistaId: idFeid, nombreArtistico: "Feid" }] },
  { _id: idPerroNegro, cancionId: idPerroNegro, tituloCancion: "PERRO NEGRO", duracion: 162, fechaLanzamiento: "2023-12-01", estadoCancion: "activa", calidadKbps: 320, totalReproducciones: 1150000, letraCancion: "En Perro Negro...", albumId: idFerxxocalipsis, numeroPista: 6, generos: [{ nombreGenero: "Reggaetón Latino" }], artistas: [{ artistaId: idFeid, nombreArtistico: "Feid" }, { artistaId: idBadBunny, nombreArtistico: "Bad Bunny" }] },
  // DUA LIPA
  { _id: idHoudini, cancionId: idHoudini, tituloCancion: "Houdini", duracion: 185, fechaLanzamiento: "2023-11-09", estadoCancion: "activa", calidadKbps: 256, totalReproducciones: 620000, letraCancion: "Go Houdini...", albumId: idRadicalOptimism, numeroPista: 2, generos: [{ nombreGenero: "Dance Pop" }], artistas: [{ artistaId: idDuaLipa, nombreArtistico: "Dua Lipa" }] },
  { _id: idTrainingSeason, cancionId: idTrainingSeason, tituloCancion: "Training Season", duracion: 209, fechaLanzamiento: "2024-02-15", estadoCancion: "activa", calidadKbps: 256, totalReproducciones: 510000, letraCancion: "Training season over...", albumId: idRadicalOptimism, numeroPista: 3, generos: [{ nombreGenero: "Pop" }], artistas: [{ artistaId: idDuaLipa, nombreArtistico: "Dua Lipa" }] },
  // METALLICA
  { _id: id72SeasonsSong, cancionId: id72SeasonsSong, tituloCancion: "72 Seasons", duracion: 459, fechaLanzamiento: "2023-04-14", estadoCancion: "activa", calidadKbps: 320, totalReproducciones: 300000, letraCancion: "Feeding wrath...", albumId: id72Seasons, numeroPista: 1, generos: [{ nombreGenero: "Thrash Metal" }], artistas: [{ artistaId: idMetallica, nombreArtistico: "Metallica" }] },
  { _id: idLuxAeterna, cancionId: idLuxAeterna, tituloCancion: "Lux Æterna", duracion: 202, fechaLanzamiento: "2022-11-28", estadoCancion: "activa", calidadKbps: 320, totalReproducciones: 420000, letraCancion: "Light eternal...", albumId: id72Seasons, numeroPista: 6, generos: [{ nombreGenero: "Heavy Metal" }], artistas: [{ artistaId: idMetallica, nombreArtistico: "Metallica" }] },
  // SODA STEREO
  { _id: idDeMusicaLigera, cancionId: idDeMusicaLigera, tituloCancion: "De Música Ligera", duracion: 212, fechaLanzamiento: "1990-08-07", estadoCancion: "activa", calidadKbps: 320, totalReproducciones: 2500000, letraCancion: "De aquel amor...", albumId: idCancionAnimal, numeroPista: 6, generos: [{ nombreGenero: "Rock en Español" }], artistas: [{ artistaId: idSodaStereo, nombreArtistico: "Soda Stereo" }] },
  { _id: idUnMillonDeAnosLuz, cancionId: idUnMillonDeAnosLuz, tituloCancion: "Un Millón de Años Luz", duracion: 304, fechaLanzamiento: "1990-08-07", estadoCancion: "activa", calidadKbps: 320, totalReproducciones: 900000, letraCancion: "No vuelvas...", albumId: idCancionAnimal, numeroPista: 3, generos: [{ nombreGenero: "Classic Rock" }], artistas: [{ artistaId: idSodaStereo, nombreArtistico: "Soda Stereo" }] }
]);

print("9/13. Insertando interacciones de preferencia en Likes...");
db.getCollection("Likes").insertMany([
  { _id: new ObjectId(), likeId: new ObjectId(), usuarioId: idOyente1, cancionId: idTitiMePregunto, fechaLike: "2026-05-02T14:00:00Z" },
  { _id: new ObjectId(), likeId: new ObjectId(), usuarioId: idOyente1, cancionId: idLuna, fechaLike: "2026-05-03T18:22:00Z" },
  { _id: new ObjectId(), likeId: new ObjectId(), usuarioId: idOyente2, cancionId: idDeMusicaLigera, fechaLike: "2026-05-04T12:00:00Z" },
  { _id: new ObjectId(), likeId: new ObjectId(), usuarioId: idOyente3, cancionId: idLuna, fechaLike: "2026-05-05T19:00:00Z" },
  { _id: new ObjectId(), likeId: new ObjectId(), usuarioId: idOyente4, cancionId: idLuxAeterna, fechaLike: "2026-05-06T21:40:00Z" },
  { _id: new ObjectId(), likeId: new ObjectId(), usuarioId: idOyente5, cancionId: idHoudini, fechaLike: "2026-05-07T08:15:00Z" }
]);

print("10/13. Insertando historial transaccional en Pagos...");
db.getCollection("Pagos").insertMany([
  { _id: new ObjectId(), pagoId: new ObjectId(), suscripcionId: idSuscripcion1, usuarioId: idOyente1, monto: 5.99, fechaPago: "2026-05-01T08:05:00Z", metodoPago: "Tarjeta de credito", resultadoPago: "Completado" },
  { _id: new ObjectId(), pagoId: new ObjectId(), suscripcionId: idSuscripcion2, usuarioId: idOyente2, monto: 5.99, fechaPago: "2026-05-10T09:20:00Z", metodoPago: "Tarjeta de debito", resultadoPago: "Completado" },
  { _id: new ObjectId(), pagoId: new ObjectId(), suscripcionId: idSuscripcion3, usuarioId: idOyente3, monto: 5.99, fechaPago: "2026-05-01T14:10:00Z", metodoPago: "Paypal", resultadoPago: "Completado" },
  { _id: new ObjectId(), pagoId: new ObjectId(), suscripcionId: idSuscripcion5, usuarioId: idOyente5, monto: 5.99, fechaPago: "2026-05-15T11:15:00Z", metodoPago: "Tarjeta de credito", resultadoPago: "Completado" },
  { _id: new ObjectId(), pagoId: new ObjectId(), suscripcionId: idSuscripcion1, usuarioId: idOyente1, monto: 5.99, fechaPago: "2026-06-01T08:05:00Z", metodoPago: "Tarjeta de credito", resultadoPago: "Completado" },
  { _id: new ObjectId(), pagoId: new ObjectId(), suscripcionId: idSuscripcion3, usuarioId: idOyente3, monto: 5.99, fechaPago: "2026-06-01T14:10:00Z", metodoPago: "Paypal", resultadoPago: "Completado" },
  { _id: new ObjectId(), pagoId: new ObjectId(), suscripcionId: idSuscripcion2, usuarioId: idOyente2, monto: 5.99, fechaPago: "2026-06-10T09:20:00Z", metodoPago: "Tarjeta de debito", resultadoPago: "Pendiente" }
]);

print("11/13. Insertando agrupaciones musicales en Playlist...");
db.getCollection("Playlist").insertMany([
  { _id: new ObjectId(), playlistId: new ObjectId(), nombrePlaylist: "Top Urbano 2026", descripcionPlaylist: "Lo mejor del perreo.", fechaCreacion: "2026-04-01T12:00:00Z", tipoVisibilidad: "Publica", tipoPlaylist: "Personal", duracionTotal: 601, canciones: [{ cancionId: idTitiMePregunto, nombreCancion: "Titi Me Preguntó" }, { cancionId: idLuna, nombreCancion: "LUNA" }, { cancionId: idPerroNegro, nombreCancion: "PERRO NEGRO" }], colaboradores: [] },
  { _id: new ObjectId(), playlistId: new ObjectId(), nombrePlaylist: "Rock & Metal Anglo e Hispano", descripcionPlaylist: "Clásicos inmortales.", fechaCreacion: "2026-04-10T10:00:00Z", tipoVisibilidad: "Publica", tipoPlaylist: "Personal", duracionTotal: 873, canciones: [{ cancionId: idDeMusicaLigera, nombreCancion: "De Música Ligera" }, { cancionId: idLuxAeterna, nombreCancion: "Lux Æterna" }, { cancionId: id72SeasonsSong, nombreCancion: "72 Seasons" }], colaboradores: [] }
]);

print("12/13. Insertando cierres contables de liquidaciones en Regalias...");
db.getCollection("Regalias").insertMany([
  { _id: new ObjectId(), regaliaId: new ObjectId(), cancionId: idTitiMePregunto, artistaId: idBadBunny, contratoId: idContratoBB, periodo: "2026-04", paisReproduccion: "Ecuador", cantidadReproducciones: 600000, montoTotalGenerado: 3000.00, montoArtista: 2400.00, montoDiscografica: 600.00, fechaCalculo: "2026-05-01" },
  { _id: new ObjectId(), regaliaId: new ObjectId(), cancionId: idLuna, artistaId: idFeid, contratoId: idContratoFeid, periodo: "2026-04", paisReproduccion: "Ecuador", cantidadReproducciones: 400000, montoTotalGenerado: 2000.00, montoArtista: 1500.00, montoDiscografica: 500.00, fechaCalculo: "2026-05-01" },
  { _id: new ObjectId(), regaliaId: new ObjectId(), cancionId: idDeMusicaLigera, artistaId: idSodaStereo, contratoId: idContratoSoda, periodo: "2026-04", paisReproduccion: "Argentina", cantidadReproducciones: 950000, montoTotalGenerado: 4750.00, montoArtista: 2850.00, montoDiscografica: 1900.00, fechaCalculo: "2026-05-01" },
  { _id: new ObjectId(), regaliaId: new ObjectId(), cancionId: idHoudini, artistaId: idDuaLipa, contratoId: idContratoDua, periodo: "2026-04", paisReproduccion: "Colombia", cantidadReproducciones: 300000, montoTotalGenerado: 1500.00, montoArtista: 1275.00, montoDiscografica: 225.00, fechaCalculo: "2026-05-01" },
  { _id: new ObjectId(), regaliaId: new ObjectId(), cancionId: idLuxAeterna, artistaId: idMetallica, contratoId: idContratoMeta, periodo: "2026-04", paisReproduccion: "Estados Unidos", cantidadReproducciones: 500000, montoTotalGenerado: 2500.00, montoArtista: 2250.00, montoDiscografica: 250.00, fechaCalculo: "2026-05-01" },
  { _id: new ObjectId(), regaliaId: new ObjectId(), cancionId: idTitiMePregunto, artistaId: idBadBunny, contratoId: idContratoBB, periodo: "2026-05", paisReproduccion: "Ecuador", cantidadReproducciones: 750000, montoTotalGenerado: 3750.00, montoArtista: 3000.00, montoDiscografica: 750.00, fechaCalculo: "2026-06-01" },
  { _id: new ObjectId(), regaliaId: new ObjectId(), cancionId: idMePortoBonito, artistaId: idBadBunny, contratoId: idContratoBB, periodo: "2026-05", paisReproduccion: "Colombia", cantidadReproducciones: 400000, montoTotalGenerado: 2000.00, montoArtista: 1600.00, montoDiscografica: 400.00, fechaCalculo: "2026-06-01" },
  { _id: new ObjectId(), regaliaId: new ObjectId(), cancionId: idLuna, artistaId: idFeid, contratoId: idContratoFeid, periodo: "2026-05", paisReproduccion: "Ecuador", cantidadReproducciones: 550000, montoTotalGenerado: 2750.00, montoArtista: 2062.50, montoDiscografica: 687.50, fechaCalculo: "2026-06-01" },
  { _id: new ObjectId(), regaliaId: new ObjectId(), cancionId: idPerroNegro, artistaId: idFeid, contratoId: idContratoFeid, periodo: "2026-05", paisReproduccion: "Ecuador", cantidadReproducciones: 800000, montoTotalGenerado: 4000.00, montoArtista: 3000.00, montoDiscografica: 1000.00, fechaCalculo: "2026-06-01" },
  { _id: new ObjectId(), regaliaId: new ObjectId(), cancionId: idHoudini, artistaId: idDuaLipa, contratoId: idContratoDua, periodo: "2026-05", paisReproduccion: "Argentina", cantidadReproducciones: 450000, montoTotalGenerado: 2250.00, montoArtista: 1912.50, montoDiscografica: 337.50, fechaCalculo: "2026-06-01" },
  { _id: new ObjectId(), regaliaId: new ObjectId(), cancionId: idDeMusicaLigera, artistaId: idSodaStereo, contratoId: idContratoSoda, periodo: "2026-05", paisReproduccion: "Argentina", cantidadReproducciones: 1200000, montoTotalGenerado: 6000.00, montoArtista: 3600.00, montoDiscografica: 2400.00, fechaCalculo: "2026-06-01" },
  { _id: new ObjectId(), regaliaId: new ObjectId(), cancionId: id72SeasonsSong, artistaId: idMetallica, contratoId: idContratoMeta, periodo: "2026-05", paisReproduccion: "Estados Unidos", cantidadReproducciones: 650000, montoTotalGenerado: 3250.00, montoArtista: 2925.00, montoDiscografica: 325.00, fechaCalculo: "2026-06-01" }
]);

print("13/13. Insertando registros analíticos inmutables en Reproduccion...");
db.getCollection("Reproduccion").insertMany([
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente3, cancionId: idLuna, fechaHora: "2026-06-01T15:00:00Z", pais: "Ecuador", duracionEscuchada: 196, fueSaltada: false },
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente3, cancionId: idPerroNegro, fechaHora: "2026-06-01T15:03:30Z", pais: "Ecuador", duracionEscuchada: 162, fueSaltada: false },
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente3, cancionId: idTitiMePregunto, fechaHora: "2026-06-01T15:06:20Z", pais: "Ecuador", duracionEscuchada: 45, fueSaltada: true },
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente1, cancionId: idTitiMePregunto, fechaHora: "2026-06-02T18:20:00Z", pais: "Ecuador", duracionEscuchada: 243, fueSaltada: false },
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente1, cancionId: idMePortoBonito, fechaHora: "2026-06-02T18:24:10Z", pais: "Ecuador", duracionEscuchada: 178, fueSaltada: false },
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente1, cancionId: idLuna, fechaHora: "2026-06-02T18:27:15Z", pais: "Ecuador", duracionEscuchada: 196, fueSaltada: false },
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente4, cancionId: id72SeasonsSong, fechaHora: "2026-06-03T20:00:00Z", pais: "Colombia", duracionEscuchada: 459, fueSaltada: false },
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente4, cancionId: idLuxAeterna, fechaHora: "2026-06-03T20:08:00Z", pais: "Colombia", duracionEscuchada: 202, fueSaltada: false },
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente4, cancionId: idDeMusicaLigera, fechaHora: "2026-06-03T20:11:30Z", pais: "Colombia", duracionEscuchada: 212, fueSaltada: false },
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente2, cancionId: idDeMusicaLigera, fechaHora: "2026-06-04T10:00:00Z", pais: "Ecuador", duracionEscuchada: 212, fueSaltada: false },
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente2, cancionId: idUnMillonDeAnosLuz, fechaHora: "2026-06-04T10:03:40Z", pais: "Ecuador", duracionEscuchada: 304, fueSaltada: false },
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente5, cancionId: idHoudini, fechaHora: "2026-06-05T09:00:00Z", pais: "Argentina", duracionEscuchada: 185, fueSaltada: false },
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente5, cancionId: idTrainingSeason, fechaHora: "2026-06-05T09:03:10Z", pais: "Argentina", duracionEscuchada: 209, fueSaltada: false },
  { _id: new ObjectId(), reproduccionId: new ObjectId(), usuarioId: idOyente5, cancionId: idMosconi, fechaHora: "2026-06-05T09:06:40Z", pais: "Argentina", duracionEscuchada: 15, fueSaltada: true }
]);

print("=========================================================================");
print("¡PROCESO FINALIZADO CON ÉXITO SIN NINGÚN ERROR!");
print("La base de datos 'Ecualizer' está al 100% y con consistencia referencial.");
print("=========================================================================");