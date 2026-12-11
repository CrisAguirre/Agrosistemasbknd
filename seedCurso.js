require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

// ═══════════════════════════════════════════════════════════
// Curso de Grado Sexto — Institución Educativa Gaitana Fxiw
// Usuario = iniciales en MAYÚSCULAS | Contraseña = iniciales en minúsculas
// Script NO destructivo: crea o actualiza, no borra otros usuarios.
// Uso:  node seedCurso.js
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

const seedCurso = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Conectado a MongoDB Agrosistemas...\n');

    // ── Administrador ──────────────────────────────────────
    const adminData = {
      name: 'Administrador',
      username: 'admin',
      email: 'admin@agrosistemas.edu',
      password: 'Admin123',
      role: 'administrador'
    };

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
      console.log('🔑 Administrador actualizado: usuario "admin" | contraseña "Admin123"\n');
    } else {
      await User.create(adminData);
      console.log('🔑 Administrador creado: usuario "admin" | contraseña "Admin123"\n');
    }

    // ── Estudiantes ────────────────────────────────────────
    console.log('══════════════════════════════════════════════════════');
    console.log('  REGISTRO DE ESTUDIANTES — GRADO SEXTO');
    console.log('══════════════════════════════════════════════════════');

    let creados = 0;
    let actualizados = 0;

    for (const est of estudiantes) {
      const email = `${est.username.toLowerCase()}@agrosistemas.edu`;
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
        console.log(`  ♻️  Actualizado: ${est.username} | ${est.name}`);
      } else {
        await User.create({
          name: est.name,
          username: est.username,
          email,
          password: est.username.toLowerCase(),
          role: 'estudiante'
        });
        creados++;
        console.log(`  ✅ Creado: ${est.username} | ${est.name}`);
      }
    }

    console.log('\n══════════════════════════════════════════════════════');
    console.log(`  Total: ${estudiantes.length} estudiantes (${creados} nuevos, ${actualizados} actualizados)`);
    console.log('  Usuario = iniciales MAYÚSCULAS | Contraseña = iniciales minúsculas');
    console.log('══════════════════════════════════════════════════════\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

seedCurso();
