import { StyleSheet } from "react-native";
import { colors } from "~/constants/colors";

export const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainer: {
    marginHorizontal: 8,
  },
  primary: {
    backgroundColor: colors.buttonPrimary,
  },
  secondary: {
    backgroundColor: colors.buttonSecondary,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  smallSize: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  mediumSize: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    height: 44,
  },
  largeSize: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    height: 52,
  },
  text: {
    fontWeight: "600",
  },
  primaryText: {
    color: colors.buttonPrimaryText,
    fontSize: 14,
  },
  secondaryText: {
    color: colors.buttonSecondaryText,
    fontSize: 14,
  },
  disabled: {
    opacity: 0.6,
  },
});
