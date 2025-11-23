import React from "react";
import { View, Text, Alert, Keyboard } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthStackParamList } from "../../../../types/navigation";
import { useAuth } from "../../context/AuthContext";
import { Input, Button } from "../../../../components/ui";
import { emailSchema, type EmailFormData } from "../../../../utils/validation";
import { styles } from "./SignInForm.styles";

type SignInFormNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  "SignIn"
>;

export const SignInForm: React.FC = () => {
  const navigation = useNavigation<SignInFormNavigationProp>();
  const { sendEmailCode, loginWithPasskey, isReady, isAuthenticated } =
    useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: EmailFormData) => {
    if (isAuthenticated) {
      Alert.alert(
        "Already logged in",
        "You are already authenticated. Please refresh the app."
      );
      return;
    }

    try {
      await sendEmailCode(data.email);
      navigation.navigate("CodeVerification", { email: data.email });
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Failed to send code"
      );
    }
  };

  const handlePasskeySignIn = async () => {
    try {
      await loginWithPasskey();
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error
          ? error.message
          : "Failed to sign in with passkey"
      );
    }
  };

  return (
    <View style={styles.form}>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <View>
            <Input
              label="Email"
              placeholder="Enter your email"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
              returnKeyType="done"
              onSubmitEditing={Keyboard.dismiss}
            />
            {errors.email && (
              <Text style={styles.errorText}>{errors.email.message}</Text>
            )}
          </View>
        )}
      />

      <Button
        title="Send Code"
        variant="primary"
        size="large"
        onPress={handleSubmit(onSubmit)}
        disabled={!isReady || isSubmitting}
        style={styles.buttonMargin}
      />

      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>OR</Text>
        <View style={styles.dividerLine} />
      </View>

      <Button
        title="Sign In with Passkey"
        variant="secondary"
        size="large"
        onPress={handlePasskeySignIn}
        disabled={!isReady}
      />
    </View>
  );
};
