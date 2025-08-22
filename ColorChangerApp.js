
// ColorChangerApp.js
import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ColorChangerApp = () => {
  // Use 'useState' to manage the background color. Set the default to 'white'.
  const [backgroundColor, setBackgroundColor] = useState('white');

  return (
    <View style={[styles.container, { backgroundColor: backgroundColor }]}>
      <Text style={styles.title}>Color Changer App</Text>
      <View style={styles.buttonContainer}>
        <Button title="White" onPress={() => setBackgroundColor('white')} />
        <Button title="Light Blue" onPress={() => setBackgroundColor('lightblue')} />
        <Button title="Light Green" onPress={() => setBackgroundColor('lightgreen')} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    // Add color for visibility on any background
    color: '#000', 
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
  },
});

export default ColorChangerApp;
