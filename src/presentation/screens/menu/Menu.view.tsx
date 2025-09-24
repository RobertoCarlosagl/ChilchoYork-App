import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  SafeAreaView,
} from 'react-native';

const MODULES = [
  { key: 'ooapas', label: 'Ooapas' },
  { key: 'obras', label: 'Obras' },
  { key: 'basura', label: 'Basura' },
  { key: 'luz', label: 'Luz' },
  { key: 'areas_verdes', label: 'Áreas Verdes' },
  // agrega más cuando quieras
];

export default function MenuView() {
  const soon = (label?: string) =>
    Alert.alert('Pronto', label ? `Abriremos ${label} más adelante.` : 'Disponible pronto.');

  const goInicio = () => {
    // Ya estás en Inicio (Menú). Opcionalmente puedes hacer scroll-to-top.
  };

  const goContacto = () => {
    // Cuando exista la pantalla Contacto, navega hacia allá.
    // Por ahora mostramos aviso para que no truene la navegación.
    soon('Contacto');
  };

  const goYo = () => {
    // Cuando exista la pantalla Yo/Perfil, navega hacia allá.
    soon('Mi información');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>H. Ayuntamiento</Text>
        </View>

        {/* CONTENIDO (MÓDULOS) */}
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.grid}>
            {MODULES.map((m) => (
              <TouchableOpacity key={m.key} style={styles.card} onPress={() => soon(m.label)}>
                <Text style={styles.cardText}>{m.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* FOOTER (NAV INFERIOR) */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.footerItem} onPress={goInicio}>
            <Text style={[styles.footerText, styles.footerTextActive]}>Inicio</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem} onPress={goContacto}>
            <Text style={styles.footerText}>Contacto</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem} onPress={goYo}>
            <Text style={styles.footerText}>Yo</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const RADIUS = 18;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#1f1f1f', // gris oscuro base
  },
  container: {
    flex: 1,
    backgroundColor: '#1f1f1f',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2b2b2b',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#3a3a3a',
  },
  headerTitle: {
    fontSize: 22,
    color: '#ffffff',
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  scroll: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 90, // dejar espacio para el footer
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  card: {
    width: '48%',
    height: 120,
    borderRadius: RADIUS,
    // “Glass” básico sin dependencias: transparencia + borde sutil
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 64,
    backgroundColor: '#2b2b2b',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#3a3a3a',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    justifyContent: 'space-around',
  },
  footerItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  footerText: {
    color: '#cfcfcf',
    fontSize: 14,
    fontWeight: '600',
  },
  footerTextActive: {
    color: '#ffffff',
  },
});
