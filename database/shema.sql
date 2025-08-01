CREATE DATABASE Weeksound;
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100),
  email VARCHAR(100) UNIQUE NOT NULL,
  password TEXT NOT NULL
);

CREATE TABLE respuestas_encuesta (
  id SERIAL PRIMARY KEY,
  id_usuario INT REFERENCES usuarios(id),
  edad INT,
  categoria VARCHAR(10),
  estado_animo VARCHAR(20),
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
