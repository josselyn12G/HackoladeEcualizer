/********************************************************************
* SCRIPT CONSOLIDADO DE OPERACIONES CRUD EN MONGODB
* Sistema de Streaming Musical
********************************************************************/


/********************************************************************
* CONSULTAS BÁSICAS DE LECTURA (FIND Y FINDONE)
********************************************************************/


// ======================================================
// Consulta 1
// Top 5 canciones con más reproducciones
// Obtiene las cinco canciones activas con mayor número
// de reproducciones, mostrando título, reproducciones
// y artistas asociados.
// ======================================================

db.Cancion.find(
  {
    estadoCancion: "activa"
  },
  {
    tituloCancion: 1,
    totalReproducciones: 1,
    artistas: 1
  }
)
.sort({
  totalReproducciones: -1
})
.limit(5);


// ======================================================
// Consulta 2
// Todos los artistas activos con su nombre artístico
// Obtiene artistas activos mostrando nombre artístico,
// correo electrónico y fecha de registro.
// ======================================================

db.Usuarios.find(
  {
    tipoUsuario: "artista",
    estado: "activo"
  },
  {
    "perfilArtista.nombreArtistico": 1,
    correo: 1,
    fechaRegistro: 1
  }
);


// ======================================================
// Consulta 3
// Suscripciones iniciadas en marzo de 2026
// Obtiene las suscripciones cuya fecha de inicio
// pertenece al mes de marzo de 2026.
// ======================================================

db.Suscripcion.find(
  {
    fechaInicio: {
      $gte: ISODate("2026-03-01T00:00:00Z"),
      $lt: ISODate("2026-04-01T00:00:00Z")
    }
  },
  {
    usuarioId: 1,
    "plan.nombrePlan": 1,
    fechaInicio: 1
  }
);


// ======================================================
// Consulta 4
// Buscar plan Premium Individual por nombre
// Recupera el documento completo del plan.
// ======================================================

db.Plan.findOne(
  {
    nombrePlan: "Premium Individual"
  }
);


// ======================================================
// Consulta 5
// Buscar suscripción activa de un usuario específico
// Obtiene la suscripción activa más reciente,
// mostrando plan y fechas de vigencia.
// ======================================================

db.Suscripcion.findOne(
  {
    estadoSuscripcion: "activa"
  },
  {
    usuarioId: 1,
    "plan.nombrePlan": 1,
    fechaInicio: 1,
    fechaFin: 1
  }
);


/********************************************************************
* CONSULTAS DE ACTUALIZACIÓN (UPDATE)
********************************************************************/


// ======================================================
// Consulta 1
// Incrementar reproducciones de "Titi Me Preguntó"
// ======================================================

db.Cancion.updateOne(
  { tituloCancion: "Titi Me Preguntó" },
  { $inc: { totalReproducciones: 1 } }
);


// ======================================================
// Consulta 2
// Marcar el pago pendiente de junio como Completado
// ======================================================

db.Pagos.updateOne(
  {
    resultadoPago: "Pendiente",
    fechaPago: { $gte: "2026-06-01T00:00:00Z" }
  },
  {
    $set: {
      resultadoPago: "Completado"
    }
  }
);


// ======================================================
// Consulta 3
// Agregar "Houdini" a la playlist "Top Urbano 2026"
// y actualizar duración total
// ======================================================

db.Playlist.updateOne(
  { nombrePlaylist: "Top Urbano 2026" },
  {
    $push: {
      canciones: {
        nombreCancion: "Houdini"
      }
    },
    $inc: {
      duracionTotal: 185
    }
  }
);


// ======================================================
// Consulta 4 (UPSERT)
// Actualizar o crear perfil de oyente
// ======================================================

db.Usuarios.updateOne(
  { correo: "nuevo.oyente@mail.com" },
  {
    $set: {
      "perfilOyente.alias": "NuevoOyente",
      "perfilOyente.paisUsuario": "Ecuador",
      estado: "activo",
      tipoUsuario: "oyente"
    }
  },
  { upsert: true }
);


// ======================================================
// Consulta 5 (UPSERT)
// Registrar o actualizar álbum guardado
// ======================================================

db.AlbumGuardado.updateOne(
  {
    usuarioId: ObjectId("6a266f95f66cca1aff072efb"),
    albumId: ObjectId("6a266f95f66cca1aff072f00")
  },
  {
    $set: {
      tituloAlbum: "Un Verano Sin Ti",
      fechaGuardado: new Date()
    }
  },
  { upsert: true }
);


// ======================================================
// Consulta 6 (UPSERT)
// Registrar o renovar suscripción de usuario
// ======================================================

db.Suscripcion.updateOne(
  {
    usuarioId: ObjectId("6a266f95f66cca1aff072efb"),
    estadoSuscripcion: "activa"
  },
  {
    $set: {
      fechaFin: new Date("2027-01-01"),
      renovacionAutomatica: true,
      "plan.nombrePlan": "Premium Individual",
      "plan.precio": 5.99
    }
  },
  { upsert: true }
);


// ======================================================
// Consulta 7
// Eliminación lógica de usuario
// ======================================================

// Inserción de usuario de prueba
db.Usuarios.insertOne({
  cedulaUsuario: "1712349876",
  primerNombre: "Carlos",
  primerApellido: "Ruiz",
  correo: "carlos.ruiz@mail.com",
  estado: "activo",
  tipoUsuario: "oyente"
});

// Eliminación lógica
db.Usuarios.updateOne(
  { correo: "carlos.ruiz@mail.com" },
  {
    $set: {
      estado: "inactivo"
    }
  }
);


// ======================================================
// Consulta 8
// Eliminación lógica de álbum
// ======================================================

// Inserción de álbum de prueba
db.Albums.insertOne({
  tituloAlbum: "EP de Prueba",
  fechaLanzamiento: "2026-06-07",
  estadoAlbum: "activo",
  nombreArtistico: "Artista Demo",
  tipoAlbum: {
    nombreTipo: "EP"
  }
});

// Eliminación lógica
db.Albums.updateOne(
  { tituloAlbum: "EP de Prueba" },
  {
    $set: {
      estadoAlbum: "inactivo"
    }
  }
);


// ======================================================
// Consulta 9
// Eliminación física de un Like
// ======================================================

// Inserción de Like de prueba
db.Likes.insertOne({
  fechaLike: new Date().toISOString()
});

// Eliminación permanente
db.Likes.deleteOne({
  fechaLike: {
    $gt: "2026-06-07T00:00:00Z"
  }
});



/********************************************************************
* CONSULTAS DE INSERCIÓN (INSERT)
********************************************************************/


// ======================================================
// Consulta 1 (INSERT)
// Registrar nueva canción en el catálogo
// ======================================================

db.Cancion.insertOne({
  tituloCancion: "Nueva Cancion Demo",
  duracion: 210,
  fechaLanzamiento: new Date("2026-06-01"),
  letraCancion: "Letra de ejemplo...",
  estadoCancion: "activa",
  totalReproducciones: 0,
  albumId: ObjectId("6a266f95f66cca1aff072f00"),
  artistas: [
    {
      artistaId: ObjectId("6a266f95f66cca1aff072ef4"),
      nombreArtistico: "Bad Bunny"
    }
  ],
  generos: [
    {
      nombreGenero: "Reggaeton",
      descripcionGenero: "Genero urbano"
    }
  ]
});


// ======================================================
// Consulta 2 (INSERT)
// Registrar nuevo pago de suscripción
// ======================================================

db.Pagos.insertOne({
  suscripcionId: ObjectId("6a266f95f66cca1aff072f1a"),
  monto: 5.99,
  fechaPago: new Date(),
  metodoPago: "Tarjeta de credito",
  resultadoPago: "Aprobado",
  usuario: {
    usuarioId: ObjectId("6a266f95f66cca1aff072efb"),
    primerNombre: "Juan",
    primerApellido: "Perez"
  }
});


// ======================================================
// Consulta 3 (INSERT)
// Registrar nuevo contrato artista-discográfica
// ======================================================

db.Contratos.insertOne({
  fechaInicio: new Date("2026-06-01"),
  fechaFin: new Date("2027-06-01"),
  porcentajeArtista: 70,
  porcentajeDiscografica: 30,
  estadoContrato: "activo",
  discograficaAsociada: {
    discograficaId: ObjectId("6a266f95f66cca1aff072e01"),
    discograficaNombre: "Sony Music"
  },
  artistaAsociado: {
    artistaId: ObjectId("6a266f95f66cca1aff072ef5"),
    artistaNombre: "Feid"
  }
});


/********************************************************************
* FIN DEL SCRIPT
********************************************************************/