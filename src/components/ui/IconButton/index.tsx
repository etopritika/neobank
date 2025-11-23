import React from "react";
import {
  TouchableOpacity,
  TouchableOpacityProps,
  StyleProp,
  ViewStyle,
} from "react-native";
import { styles } from "./IconButton.styles";

interface IconButtonProps extends TouchableOpacityProps {
  icon: React.ReactNode;
  size?: "small" | "medium" | "large";
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  size = "medium",
  style,
  disabled,
  ...props
}) => {
  const buttonStyle: StyleProp<ViewStyle> = [
    styles.button,
    styles[`${size}Size`],
    disabled && styles.disabled,
    style,
  ];

  return (
    <TouchableOpacity style={buttonStyle} disabled={disabled} {...props}>
      {icon}
    </TouchableOpacity>
  );
};
