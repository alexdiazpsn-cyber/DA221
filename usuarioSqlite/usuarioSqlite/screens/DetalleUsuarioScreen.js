import React, { useEffect, useState } from "react";
import {
  Modal,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  buscarUsuario,
  eliminarUsuario,
} from "../services/usuariosService";

export default function DetalleUsuarioScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [usuario, setUsuario] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    async function cargarUsuario() {
      try {
        const idNumero = typeof id === "string" ? Number(id) : NaN;
        const resultado =
          Number.isInteger(idNumero) && idNumero > 0
            ? await buscarUsuario(idNumero)
            : null;
        setUsuario(resultado || null);
        if (!resultado) {
          alert("No se encontró el usuario solicitado.");
        }
      } catch (error) {
        alert(error.message || "No se pudo cargar el usuario.");
      }
    }

    cargarUsuario();
  }, [id]);

  async function confirmarEliminacion() {
    try {
      await eliminarUsuario(usuario.id);
      setModalVisible(false);
      router.replace("/consulta");
    } catch (error) {
      setModalVisible(false);
      alert(error.message || "No se pudo eliminar el usuario.");
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Detalle del usuario</Text>
      {usuario ? (
        <View style={styles.card}>
          <Text style={styles.label}>Nombre</Text>
          <Text style={styles.value}>{usuario.nombre}</Text>
          <Text style={styles.label}>Edad</Text>
          <Text style={styles.value}>{usuario.edad} años</Text>
          <View style={styles.actions}>
            <Pressable
              style={[styles.button, styles.editButton]}
              onPress={() =>
                router.push({
                  pathname: "/actualiza",
                  params: { id: String(usuario.id) },
                })
              }
            >
              <Text style={styles.buttonText}>Actualizar</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.deleteButton]}
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.buttonText}>Eliminar</Text>
            </Pressable>
          </View>
        </View>
      ) : null}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Confirmar eliminación</Text>
            <Text style={styles.dialogText}>
              ¿Deseas eliminar a {usuario?.nombre}?
            </Text>
            <View style={styles.actions}>
              <Pressable
                style={[styles.button, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Cancelar</Text>
              </Pressable>
              <Pressable
                style={[styles.button, styles.deleteButton]}
                onPress={confirmarEliminacion}
              >
                <Text style={styles.buttonText}>Sí, eliminar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7FA", padding: 20 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1F2937",
    textAlign: "center",
    marginBottom: 20,
  },
  card: { backgroundColor: "#FFFFFF", borderRadius: 12, padding: 20 },
  label: { color: "#6B7280", marginTop: 12 },
  value: { color: "#1F2937", fontSize: 20, fontWeight: "bold", marginTop: 4 },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginTop: 24,
  },
  button: {
    borderRadius: 8,
    paddingVertical: 11,
    paddingHorizontal: 18,
    alignItems: "center",
  },
  editButton: { backgroundColor: "#D97706" },
  deleteButton: { backgroundColor: "#DC2626" },
  buttonText: { color: "#FFFFFF", fontWeight: "bold" },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  dialog: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 22,
    alignItems: "center",
  },
  dialogTitle: {
    color: "#B91C1C",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },
  dialogText: { color: "#374151", textAlign: "center" },
  cancelButton: { backgroundColor: "#E5E7EB" },
  cancelText: { color: "#1F2937", fontWeight: "bold" },
});
