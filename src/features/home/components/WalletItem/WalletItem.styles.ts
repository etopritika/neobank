import { StyleSheet } from "react-native";
import { colors } from "~/constants/colors";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.backgroundLight,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
    minWidth: 0,
  },
  addressInfo: {
    flex: 1,
    marginRight: 12,
    minWidth: 0,
    flexShrink: 1,
  },
  walletIndex: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.textSecondary,
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.text,
    fontFamily: "monospace",
    minWidth: 0,
  },
  copyButton: {
    flexShrink: 0,
  },
});
