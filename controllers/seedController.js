const User = require('../models/User');

// ═══════════════════════════════════════════════════════════
// Migración del curso de Grado Sexto — I.E. Gaitana Fxiw
// Endpoint protegido: solo un administrador autenticado puede ejecutarlo.
// Usuario = iniciales en MAYÚSCULAS | Contraseña = iniciales en minúsculas
// ═══════════════════════════════════════════════════════════
const estudiantes = [
  { name: 'Basto Saniceto Keiler Camilo', username: 'BSKC' },
  { name: 'Calambas Perdomo Breider Yefrey', username: 'CPBY' },
  { name: 'Copoque Copaque Sahily Jossely', username: 'CCSJ' },
  { name: 'Embus Tenorio Isabella del Pilar', username: 'ETIP' },
  { name: 'Guegia Baicue Arelis Viviana', username: 'GBAV' },
  { name: 'Guegia Yonda Einer Yecid', username: 'GYEY' },
  { name: 'Inseca Perdomo Yhofrey Elian', username: 'IPYE' },
  { name: 'Jorge Guejia Sekdxih Een', username: 'JGSE' },
  { name: 'Oca Pacho Bladimir Ricardo', username: 'OPBR' },
  { name: 'Perdomo Baicue Jhohan Esteban', username: 'PBJE' },
  { name: 'Perdomo Velasco Juan Jose', username: 'PVJJ' },
  { name: 'Pete Chindicue Fraisy Edeny', username: 'PCFE' },
  { name: 'Pete Inseca Mileidy Lorena', username: 'PIML' },
  { name: 'Pete Pecopaque Jonnier Norvey', username: 'PPJN' },
  { name: 'Putscue Inseca Loreidy Andrea', username: 'PILA' },
  { name: 'Quilcue Yaqui Yina Catalina', username: 'QYYC' },
  { name: 'Rios Puscue Daniel Alexis', username: 'RPDA' },
  { name: 'Velasco Cuene Daniel Felipe', username: 'VCDF' },
  { name: 'Velasco Velasco Dayeli', username: 'VVD' },
  { name: 'Yajimbo Baicue Liseth Adriana', username: 'YBLA' },
  { name: 'Yonda Guegia Juan Elias', username: 'YGJE' },
  { name: 'Yonda Quilcue Efrain', username: 'YQE' },
  { name: 'Yucue Yonda Freyder Farith', username: 'YYFF' }
];

const seedCourseUsers = async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'administrador') {
      return res.status(403).json({ message: 'Solo un administrador puede ejecutar esta migración.' });
    }

    let creados = 0;
    let actualizados = 0;
    const errores = [];

    // ── Administrador ──────────────────────────────────────
    const adminData = {
      name: 'Administrador',
      username: 'admin',
      email: 'admin@agrosistemas.edu',
      password: 'Admin123',
      role: 'administrador'
    };

    try {
      let admin = await User.findOne({
        $or: [
          { username: 'admin' },
          { email: 'admin@agrosistemas.edu' },
          { email: 'krontroth@gmail.com' }
        ]
      });

      if (admin) {
        admin.name = adminData.name;
        admin.username = adminData.username;
        admin.email = adminData.email;
        admin.password = adminData.password;
        admin.role = adminData.role;
        await admin.save();
        actualizados++;
      } else {
        await User.create(adminData);
        creados++;
      }
    } catch (e) {
      errores.push(`admin: ${e.message}`);
    }

    // ── Estudiantes ────────────────────────────────────────
    for (const est of estudiantes) {
      const email = `${est.username.toLowerCase()}@agrosistemas.edu`;
      try {
        let user = await User.findOne({
          $or: [{ username: est.username }, { email }]
        });

        if (user) {
          user.name = est.name;
          user.username = est.username;
          user.email = email;
          user.password = est.username.toLowerCase();
          user.role = 'estudiante';
          await user.save();
          actualizados++;
        } else {
          await User.create({
            name: est.name,
            username: est.username,
            email,
            password: est.username.toLowerCase(),
            role: 'estudiante'
          });
          creados++;
        }
      } catch (e) {
        errores.push(`${est.username}: ${e.message}`);
      }
    }

    res.json({
      message: 'Migración del curso ejecutada.',
      admin: { username: adminData.username, password: adminData.password },
      creados,
      actualizados,
      totalEstudiantes: estudiantes.length,
      errores
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { seedCourseUsers };
