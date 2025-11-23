import { StyleSheet } from "react-native";
import { colors } from "~/constants/colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: colors.text,
  },
  infoSection: {
    flex: 1,
  },
  infoSectionContent: {
    paddingBottom: 24,
  },
  walletSection: {
    marginBottom: 32,
  },
  walletLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textSecondary,
    marginBottom: 8,
  },
  noWalletText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.textSecondary,
    fontStyle: "italic",
  },
  logoutButton: {
    backgroundColor: colors.buttonPrimary,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  logoutButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.buttonPrimaryText,
  },
});
