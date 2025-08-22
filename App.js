// App.js
import React from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
// import CounterApp from './CounterApp'; // Commented out
import ColorChangerApp from './ColorChangerApp'; // Imported instead

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ColorChangerApp />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
