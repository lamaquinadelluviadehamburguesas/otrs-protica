import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, Dimensions } from 'react-native';

const Navegacion = ({ vistaActual, cambiarVista }) => {
  const [menuVisible, setMenuVisible] = useState(false);

  const opciones = [
    { id: 'productos', titulo: 'Productos', icono: '📦' },
    { id: 'clientes', titulo: 'Clientes', icono: '👥' }
  ];

  const handleSeleccionar = (opcion) => {
    cambiarVista(opcion.id);
    setMenuVisible(false);
  };

  const getVistaActual = () => {
    return opciones.find(opcion => opcion.id === vistaActual) || opciones[0];
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.botonPrincipal}
        onPress={() => setMenuVisible(true)}
      >
        <Text style={styles.icono}>{getVistaActual().icono}</Text>
        <Text style={styles.texto}>{getVistaActual().titulo}</Text>
        <Text style={styles.flecha}>▼</Text>
      </TouchableOpacity>

      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableOpacity 
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setMenuVisible(false)}
        >
          <View style={styles.menuContainer}>
            <View style={styles.menu}>
              <Text style={styles.tituloMenu}>Seleccionar Vista</Text>
              {opciones.map((opcion) => (
                <TouchableOpacity
                  key={opcion.id}
                  style={[
                    styles.opcion,
                    vistaActual === opcion.id && styles.opcionSeleccionada
                  ]}
                  onPress={() => handleSeleccionar(opcion)}
                >
                  <Text style={styles.iconoOpcion}>{opcion.icono}</Text>
                  <Text style={[
                    styles.textoOpcion,
                    vistaActual === opcion.id && styles.textoSeleccionado
                  ]}>
                    {opcion.titulo}
                  </Text>
                  {vistaActual === opcion.id && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    zIndex: 1000,
    position: 'relative'
  },
  botonPrincipal: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 5,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  icono: {
    fontSize: 20,
    marginRight: 8
  },
  texto: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1
  },
  flecha: {
    color: 'white',
    fontSize: 12,
    marginLeft: 8
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  menuContainer: {
    width: Dimensions.get('window').width * 0.8,
    maxWidth: 300
  },
  menu: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  tituloMenu: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#333'
  },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#f8f9fa'
  },
  opcionSeleccionada: {
    backgroundColor: '#e3f2fd',
    borderWidth: 1,
    borderColor: '#2196F3'
  },
  iconoOpcion: {
    fontSize: 20,
    marginRight: 12,
    width: 24,
    textAlign: 'center'
  },
  textoOpcion: {
    fontSize: 16,
    color: '#333',
    flex: 1
  },
  textoSeleccionado: {
    color: '#2196F3',
    fontWeight: 'bold'
  },
  checkmark: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: 'bold'
  }
});

export default Navegacion;
