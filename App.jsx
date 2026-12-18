import { StyleSheet, View, FlatList } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [formations, setFormations] = useState([]);

  const fetchFormations = async () => {
    const ctr = AbortController();
  }

  return (
    <View style={styles.container}>
      <FlatList
        
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
