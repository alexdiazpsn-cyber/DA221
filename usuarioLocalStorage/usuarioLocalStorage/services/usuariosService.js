import {
  eliminarDato,
  guardarDato,
  obtenerDato,
} from "../storage/localStorage";

const claveUsuarios = "usuarios";

function validarUsuario(nombre, edad) {
  const nombreValido = typeof nombre === "string" ? nombre.trim() : "";
  const edadValida = Number(edad);

  if (!nombreValido) {
    throw new Error("El nombre es obligatorio.");
  }

  if (edad === "" || !Number.isInteger(edadValida) || edadValida < 1) {
    throw new Error("La edad debe ser un número entero mayor que cero.");
  }

  return { nombre: nombreValido, edad: edadValida };
}

export async function obtenerUsuarios() {
  return (await obtenerDato(claveUsuarios)) || [];
}

export async function buscarUsuario(id) {
  const usuarios = await obtenerUsuarios();
  return usuarios.find((usuario) => usuario.id === id);
}

export async function agregarUsuario(datos) {
  const usuarios = await obtenerUsuarios();
  const usuario = {
    id: Date.now().toString(),
    ...validarUsuario(datos.nombre, datos.edad),
  };

  usuarios.push(usuario);
  await guardarDato(claveUsuarios, usuarios);
  return usuario;
}

export async function actualizarUsuario(id, datos) {
  const usuarios = await obtenerUsuarios();
  const indice = usuarios.findIndex((usuario) => usuario.id === id);

  if (indice === -1) {
    throw new Error("No se encontró el usuario.");
  }

  usuarios[indice] = {
    id,
    ...validarUsuario(datos.nombre, datos.edad),
  };
  await guardarDato(claveUsuarios, usuarios);
}

export async function eliminarUsuario(id) {
  const usuarios = await obtenerUsuarios();
  const usuariosActualizados = usuarios.filter((usuario) => usuario.id !== id);

  if (usuariosActualizados.length === usuarios.length) {
    throw new Error("No se encontró el usuario.");
  }

  if (usuariosActualizados.length === 0) {
    await eliminarDato(claveUsuarios);
  } else {
    await guardarDato(claveUsuarios, usuariosActualizados);
  }
}
