import React from "react";
import { View, Text, TextInput, TextInputProps } from "react-native";
import { colors } from "~/constants/colors";
import { styles } from "./Input.styles";

interface InputProps extends TextInputProps {
  label?: string;
  rightElement?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  style,
  rightElement,
  ...props
}) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputWrapper}>
        <TextInput
          style={[
            styles.input,
            rightElement ? styles.inputWithRightElement : null,
            style,
          ]}
          placeholderTextColor={colors.textTertiary}
          {...props}
        />
        {rightElement && (
          <View style={styles.rightElementContainer}>{rightElement}</View>
        )}
      </View>
    </View>
  );
};
