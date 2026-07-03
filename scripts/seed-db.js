import { Pool } from "pg";

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgres://postgres:postgres@localhost:5432/gedeon_survey",
});

const statements = [
  `CREATE TABLE IF NOT EXISTS survey_questions (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    section TEXT DEFAULT '',
    type TEXT NOT NULL DEFAULT 'text',
    options JSONB DEFAULT '[]'::jsonb,
    required BOOLEAN DEFAULT true,
    "order" INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE TABLE IF NOT EXISTS survey_answers (
    id SERIAL PRIMARY KEY,
    answers JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )`,
  `INSERT INTO survey_questions (title, section, type, options, required, "order")
   SELECT '¿Qué tan claro te pareció el contenido de la plataforma Gedeón?', 'Experiencia general', 'rating', '["1","2","3","4","5"]', true, 1
   WHERE NOT EXISTS (SELECT 1 FROM survey_questions WHERE title = '¿Qué tan claro te pareció el contenido de la plataforma Gedeón?')`,
  `INSERT INTO survey_questions (title, section, type, options, required, "order")
   SELECT '¿Qué aspecto te gustaría mejorar en la plataforma?', 'Mejoras', 'textarea', '[]', false, 2
   WHERE NOT EXISTS (SELECT 1 FROM survey_questions WHERE title = '¿Qué aspecto te gustaría mejorar en la plataforma?')`,
  `INSERT INTO survey_questions (title, section, type, options, required, "order")
   SELECT '¿Recomendarías Gedeón a otra congregación?', 'Recomendación', 'radio', '["Sí","No","Tal vez"]', true, 3
   WHERE NOT EXISTS (SELECT 1 FROM survey_questions WHERE title = '¿Recomendarías Gedeón a otra congregación?')`,
];

async function main() {
  try {
    for (const statement of statements) {
      await pool.query(statement);
    }
    const result = await pool.query(
      "SELECT COUNT(*)::int AS count FROM survey_questions",
    );
    console.log(
      `Base de datos lista. Preguntas cargadas: ${result.rows[0].count}`,
    );
  } catch (error) {
    console.error("No se pudo inicializar la base de datos.", error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

main();
