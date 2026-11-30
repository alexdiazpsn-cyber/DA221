import { obtenerConexion } from "../database/database";

export async function obtenerUsuarios() {
  const baseDatos = await obtenerConexion();
  return await baseDatos.getAllAsync(
    "SELECT id, nombre, edad FROM usuarios ORDER BY id",
  );
}

export async function buscarUsuarioPorId(id) {
  const baseDatos = await obtenerConexion();
  return await baseDatos.getFirstAsync(
    "SELECT id, nombre, edad FROM usuarios WHERE id = ?",
    id,
  );
}

export async function insertarUsuario(nombre, edad) {
  const baseDatos = await obtenerConexion();
  return await baseDatos.runAsync(
    "INSERT INTO usuarios (nombre, edad) VALUES (?, ?)",
    nombre,
    edad,
  );
}

export async function actualizarUsuario(id, nombre, edad) {
  const baseDatos = await obtenerConexion();
  return await baseDatos.runAsync(
    "UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?",
    nombre,
    edad,
    id,
  );
}

export async function eliminarUsuario(id) {
  const baseDatos = await obtenerConexion();
  return await baseDatos.runAsync("DELETE FROM usuarios WHERE id = ?", id);
}
