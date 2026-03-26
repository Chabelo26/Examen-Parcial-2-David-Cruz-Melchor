import { useFonts, Orbitron_700Bold } from '@expo-google-fonts/orbitron';
import { StyleSheet, Text, View, Pressable, FlatList } from 'react-native';
import { useState, useEffect } from 'react';

export default function App() {
  const [notificaciones, setNotificaciones] = useState([]);
  
  const contadorNoLeidas = notificaciones.filter(notif => notif.estado === "no leida").length;
//el intervalo de tiempo en el q se crearan
  useEffect(() => {
    const intervalo = setInterval(() => {
      const nuevaNotificacion = {
        id: Math.random().toString(),
        mensaje: "nueva noti a las " + new Date().toLocaleTimeString(),
        estado: "no leida"
      };
      setNotificaciones(prev => [nuevaNotificacion, ...prev]);
    }, 5000);
    return () => clearInterval(intervalo);
  }, []);
//para marcar como leida 
  const marcarComoLeida = (id) => {
    setNotificaciones(prev => prev.map(notif => {
      if (notif.id === id) {
        return { ...notif, estado: "leida" };
      }
      return notif;
    }));
  };
//para marcar todo leido
  const todasLeidas = () => {
    setNotificaciones(prev => prev.map(notif => ({ ...notif, estado: "leida" })));
  };

//el renderItem para mostrar la notificacion
  const renderItem = ({item}) => {
    const fueLeida = item.estado === "leida";
    return (
      <Pressable 
        style={[styles.card, fueLeida ? styles.cardLeida : styles.cardNoLeida]} 
        onPress={() => marcarComoLeida(item.id)}
      >
        <Text style={[styles.mensaje, fueLeida && styles.textoLeido]}>
          {item.mensaje}
        </Text>
        <Text style={styles.estadoTexto}>
          {fueLeida ? "leida :)" : "no leida :("}
        </Text>
      </Pressable>
    );
  }
//boton y contador de lo no leido
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Notificaciones chidas </Text>
        <Text style={styles.contador}>sin leer: {contadorNoLeidas}</Text>
        
        <Pressable style={styles.botonTodas} onPress={todasLeidas}>
          <Text style={styles.textoBotonTodas}>verlas todas aunque no las hayas leido mmm</Text>
        </Pressable>

      </View>
      {/*el flatlist para cunado no hay nada8*/}
      <FlatList
        data={notificaciones}
        keyExtractor={(item) => item.id}
        renderItem={renderItem} 
        contentContainerStyle={styles.listaContainer}
        ListEmptyComponent={<Text style={styles.textoVacio}>nadie te ha contactado</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: 20,
    paddingHorizontal: 10,
  },
  header: {
    marginBottom: 10,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'Orbitron_700Bold',
  },
  contador: {
    fontSize: 16,
    color: 'red',
  },
  botonTodas: {
    backgroundColor: 'blue',
    padding: 10,
    marginBottom: 15,
  },
  textoBotonTodas: {
    color: 'white',
    textAlign: 'center',
  },
  listaContainer: {
    paddingBottom: 20,
  },
  card: {
    padding: 10,
    borderBottomWidth: 5,
    borderColor: "gray",
  },
  cardNoLeida: {
    backgroundColor: '#e6f7ff',
  },
  cardLeida: {
    backgroundColor: '#f2f2f2',
  },
  mensaje: {
    fontSize: 16,
    marginBottom: 5,
  },
  textoLeido: {
    color: 'gray', 
  },
  estadoTexto: {
    fontSize: 15,
    color: 'gray',
  },
  textoVacio: {
    textAlign: 'center',
    marginTop: 20,
  }
});
