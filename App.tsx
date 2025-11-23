import "fast-text-encoding";
import "react-native-get-random-values";
import "@ethersproject/shims";
import "react-native-gesture-handler";

import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { PrivyProvider } from "@privy-io/expo";
import { AppNavigator, AuthNavigator } from "./src/navigation";
import { AuthProvider, useAuth } from "./src/features/auth";
import { colors } from "./src/constants/colors";
import { privyService } from "./src/services/privy";

const AppContent: React.FC = () => {
  const { isAuthenticated, isReady } = useAuth();

  if (!isReady) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

const App: React.FC = () => {
  const privyConfig = privyService.getConfig();

  return (
    <PrivyProvider appId={privyConfig.appId} clientId={privyConfig.clientId}>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </PrivyProvider>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
});

export default App;
