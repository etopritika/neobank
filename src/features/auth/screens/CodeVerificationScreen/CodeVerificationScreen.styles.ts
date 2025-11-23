import { StyleSheet } from "react-native";
import { colors } from "~/constants/colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  form: {
    flexGrow: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 8,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.backgroundLight,
  },
  primaryButton: {
    height: 52,
    backgroundColor: colors.buttonPrimary,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.buttonPrimaryText,
  },
  secondaryButton: {
    height: 52,
    backgroundColor: colors.buttonSecondary,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.buttonSecondaryText,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonMargin: {
    marginBottom: 24,
  },
  secondaryButtonMargin: {
    marginTop: 12,
  },
});
