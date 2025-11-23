import React from "react";
import {
  TouchableOpacity,
  Text,
  View,
  TouchableOpacityProps,
  StyleProp,
  TextStyle,
  ViewStyle,
} from "react-native";
import { styles } from "./Button.styles";

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
  icon?: React.ReactNode;
  iconRight?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = "primary",
  size = "medium",
  icon,
  iconRight = false,
  style,
  disabled,
  ...props
}) => {
  const buttonStyle: StyleProp<ViewStyle> = [
    styles.button,
    styles[variant],
    styles[`${size}Size`],
    disabled && styles.disabled,
    style,
  ];

  const textStyle: StyleProp<TextStyle> = [
    styles.text,
    styles[`${variant}Text`],
  ];

  const content = (
    <View style={styles.content}>
      {icon && !iconRight && <View style={styles.iconContainer}>{icon}</View>}
      <Text style={textStyle}>{title}</Text>
      {icon && iconRight && <View style={styles.iconContainer}>{icon}</View>}
    </View>
  );

  return (
    <TouchableOpacity style={buttonStyle} disabled={disabled} {...props}>
      {content}
    </TouchableOpacity>
  );
};
