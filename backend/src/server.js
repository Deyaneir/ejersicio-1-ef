import express from "express";
import cors from "cors";
import session from "express-session";
import authRoutes from "./routes/auth_routes.js";
import estudianteRoutes from "./routes/estudiante_routes.js";
import materiaRoutes from "./routes/materia_routes.js";
import matriculaRoutes from "./routes/matricula_routes.js";

const app = express();

// ===== 1. MIDDLEWARES DE CONFIGURACIÓN (OBLIGATORIOS PRIMERO) =====

// Body parser - Debe ir antes de cualquier ruta para que req.body funcione
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS - Configuración de permisos
app.use(
  cors({
    origin: [
      'https://c1sistema-matriculas.vercel.app',
      'https://c1sistema-matriculasfront.vercel.app',
      'http://localhost:5173', // Puerto por defecto de Vite
      'http://localhost:3000',
      'http://localhost:5000',
      process.env.URL_FRONTEND,
    ].filter(Boolean),
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// ===== 2. CONFIGURACIÓN DE SESIONES =====
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'tu_secreto_temporal',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: process.env.NODE_ENV === 'production',
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

// ===== 3. RUTAS DE PRUEBA Y SALUD =====

app.get("/", (req, res) => {
  res.send("✅ API de Sistema de Gestión de Matrículas - Funcionando");
});

// Ruta de diagnóstico rápido
app.post("/api/auth/login-test", (req, res) => {
    res.json({ 
      message: "La ruta base funciona",
      recibido: req.body 
    });
});

// ===== 4. DEFINICIÓN DE RUTAS DE LA API =====

// Autenticación - Aquí es donde vive /api/auth/login
app.use("/api/auth", authRoutes);

// Estudiantes
app.use("/api/estudiantes", estudianteRoutes);

// Materias
app.use("/api/materias", materiaRoutes);

// Matrículas
app.use("/api/matriculas", matriculaRoutes);

// ===== 5. MANEJO DE ERRORES (SIEMPRE AL FINAL) =====

// Manejador para rutas no encontradas (404)
app.use((req, res) => {
  console.log(`⚠️ 404 en: ${req.method} ${req.originalUrl}`);
  res.status(404).json({
    success: false,
    message: `Endpoint no encontrado - 404 (${req.originalUrl})`
  });
});

// Manejador global de errores (500)
app.use((err, req, res, next) => {
  console.error('❌ Error Interno:', err);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

export default app;