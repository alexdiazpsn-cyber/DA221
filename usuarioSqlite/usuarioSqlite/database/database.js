import * as SQLite from "expo-sqlite";

let conexion;

export async function obtenerConexion() {
  if (!conexion) {
    conexion = SQLite.openDatabaseAsync("usuarios.db")
      .then(async (baseDatos) => {
        await baseDatos.execAsync(
          "CREATE TABLE IF NOT EXISTS usuarios (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL, edad INTEGER NOT NULL);",
        );
        return baseDatos;
      })
      .catch((error) => {
        conexion = null;
        throw error;
      });
  }

  return conexion;
}
