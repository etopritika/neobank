import React, { useState } from "react";
import {
  View,
  Text,
  Keyboard,
  TouchableWithoutFeedback,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import * as Clipboard from "expo-clipboard";
import { AuthStackParamList } from "../../../../types/navigation";
import { useAuth } from "../../context/AuthContext";
import { Input, Button } from "../../../../components/ui";
import { styles } from "./CodeVerificationScreen.styles";

type CodeVerificationScreenRouteProp = RouteProp<
  AuthStackParamList,
  "CodeVerification"
>;
type CodeVerificationScreenNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  "CodeVerification"
>;

export const CodeVerificationScreen: React.FC = () => {
  const [code, setCode] = useState("");
  const route = useRoute<CodeVerificationScreenRouteProp>();
  const navigation = useNavigation<CodeVerificationScreenNavigationProp>();
  const { email } = route.params;
  const { loginWithEmailCode, isReady } = useAuth();

  const handleVerifyCode = async () => {
    if (!code.trim()) {
      Alert.alert("Error", "Please enter the code");
      return;
    }

    try {
      await loginWithEmailCode(code.trim(), email);
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Failed to verify code"
      );
    }
  };

  const handleChangeEmail = () => {
    navigation.goBack();
  };

  const handlePaste = async () => {
    try {
      const clipboardText = await Clipboard.getStringAsync();
      if (clipboardText.trim()) {
        setCode(clipboardText.trim());
      } else {
        Alert.alert("Info", "Clipboard is empty");
      }
    } catch (error) {
      Alert.alert("Error", "Failed to read from clipboard");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAwareScrollView
          style={styles.keyboardView}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Enter Verification Code</Text>
            <Text style={styles.subtitle}>We sent a code to {email}</Text>
          </View>

          <View style={styles.form}>
            <Input
              label="Verification Code"
              placeholder="Enter code"
              value={code}
              onChangeText={(text) => setCode(text.trim())}
              keyboardType="number-pad"
              autoCapitalize="none"
              autoComplete="sms-otp"
              textContentType="oneTimeCode"
              editable={isReady}
              returnKeyType="done"
              onSubmitEditing={handleVerifyCode}
              rightElement={
                <Button
                  title="Paste"
                  variant="secondary"
                  size="small"
                  onPress={handlePaste}
                  disabled={!isReady}
                />
              }
            />

            <Button
              title="Verify Code"
              variant="primary"
              size="large"
              onPress={handleVerifyCode}
              disabled={!isReady}
              style={styles.buttonMargin}
            />

            <Button
              title="Change Email"
              variant="secondary"
              size="large"
              onPress={handleChangeEmail}
              style={styles.secondaryButtonMargin}
            />
          </View>
        </KeyboardAwareScrollView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};
