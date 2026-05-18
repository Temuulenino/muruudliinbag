import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Alert } from 'react-native';
import { aimag, imageMap } from '../data/aimag';



export default function Tab() {
  const [aimags, setAimags] = useState(aimag);

const handlePress = (id: number) => {
  setAimags(currentAimags =>
    currentAimags.map(item =>
      item.id === id
        ? { ...item, ochson: item.ochson === 1 ? 0 : 1 }
        : item
    )
  );
};

  return (
    <View style={styles.container}>
      <View>
        <Image source={require('@/assets/archive/back.png')} style={{ width: 350, height: 170 }} />
        {aimags.filter(item => item.ochson === 1).map(item => (
          <Image key={item.id} source={imageMap[item.image]} style={{ width: 350, height: 170, position: 'absolute' }} />
        ))}
      </View>
      <Text style={styles.title}>Зуншлага</Text>
      <FlatList
        data={aimags}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handlePress(item.id)}>
            <View style={styles.card}>
              <Text style={styles.aimagName}>{item.aname}</Text>
              <Text style={styles.status}>{item.ochson}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 20,
    paddingTop: 60,
  },
  dateText: {
    fontSize: 14,
    color: '#888',
    marginBottom: 5,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#1a1a1a',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // Shadow for iOS/Android
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  aimagName: {
    fontSize: 18,
    fontWeight: '600',
  },
  status: {
    fontSize: 14,
    color: '#666',
  },
});