
import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import Productos from "./src/views/Productos";
import Clientes from "./src/views/Clientes";
import Navegacion from "./src/Components/Navegacion";

export default function App() {
  const [vistaActual, setVistaActual] = useState('productos');

  const cambiarVista = (nuevaVista) => {
    setVistaActual(nuevaVista);
  };

  const renderizarVista = () => {
    switch (vistaActual) {
      case 'productos':
        return <Productos />;
      case 'clientes':
        return <Clientes />;
      default:
        return <Productos />;
    }
  };

  return (
    <View style={styles.container}>
      <Navegacion vistaActual={vistaActual} cambiarVista={cambiarVista} />
      {renderizarVista()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  }
});