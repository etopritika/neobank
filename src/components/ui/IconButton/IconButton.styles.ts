import { StyleSheet } from "react-native";
import { colors } from "~/constants/colors";

export const styles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.buttonPrimary,
    borderRadius: 8,
  },
  smallSize: {
    width: 32,
    height: 32,
  },
  mediumSize: {
    width: 40,
    height: 40,
  },
  largeSize: {
    width: 48,
    height: 48,
  },
  disabled: {
    opacity: 0.6,
  },
});
