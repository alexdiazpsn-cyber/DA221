import {
  actualizarUsuario as actualizarEnBaseDatos,
  buscarUsuarioPorId,
  eliminarUsuario as eliminarDeBaseDatos,
  insertarUsuario,
  obtenerUsuarios as obtenerTodos,
} from "../repositories/usuariosRepository";

function validarUsuario(nombre, edad) {
  const nombreValido = typeof nombre === "string" ? nombre.trim() : "";
  const edadValida = Number(edad);

  if (!nombreValido) {
    throw new Error("El nombre es obligatorio.");
  }

  if (edad === "" || !Number.isInteger(edadValida) || edadValida <= 0) {
    throw new Error("La edad debe ser un número entero mayor que cero.");
  }

  return { nombre: nombreValido, edad: edadValida };
}

export async function obtenerUsuarios() {
  return await obtenerTodos();
}

export async function buscarUsuario(id) {
  return await buscarUsuarioPorId(id);
}

export async function agregarUsuario(datos) {
  const usuario = validarUsuario(datos.nombre, datos.edad);
  const resultado = await insertarUsuario(usuario.nombre, usuario.edad);
  return { id: resultado.lastInsertRowId, ...usuario };
}

export async function actualizarUsuario(id, datos) {
  const usuario = validarUsuario(datos.nombre, datos.edad);
  const resultado = await actualizarEnBaseDatos(
    id,
    usuario.nombre,
    usuario.edad,
  );

  if (resultado.changes === 0) {
    throw new Error("No se encontró el usuario.");
  }
}

export async function eliminarUsuario(id) {
  const resultado = await eliminarDeBaseDatos(id);

  if (resultado.changes === 0) {
    throw new Error("No se encontró el usuario.");
  }
}
