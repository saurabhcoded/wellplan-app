// App.js

import React from 'react';
import { StyleSheet, View, ActivityIndicator, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

const App = () => {
  // WebView loading indicator
  const LoadingIndicatorView = () => {
    return (
      <ActivityIndicator
        color="#009b88"
        size="large"
        style={styles.ActivityIndicatorStyle}
      />
    );
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      <SafeAreaView style={styles.container}>
        <WebView
          source={{ uri: 'https://wellplan.vercel.app' }} // Replace with your URL
          renderLoading={LoadingIndicatorView}
          startInLoadingState={true}
          style={styles.webView}
          bounces={false} // Disable bounce on iOS
          overScrollMode="never"
        />
      </SafeAreaView>
    </>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', // dark background
  },
  titleBar: {
    height: 56,
    backgroundColor: '#1f1f1f', // darker shade for title bar
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4, // shadow on android
    shadowColor: '#000', // shadow on iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  titleText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '600',
  },
  webView: {
    flex: 1,
    backgroundColor: '#121212',
  },
  ActivityIndicatorStyle: {
    flex: 1,
    justifyContent: 'center',
  },
});
