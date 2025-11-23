import { StyleSheet } from "react-native";
import { colors } from "~/constants/colors";

export const styles = StyleSheet.create({
  form: {
    flex: 1,
    gap: 14,
  },
  inputContainer: {
    marginBottom: 24,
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
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    color: colors.textTertiary,
    fontWeight: "500",
  },
  passkeyButton: {
    height: 52,
    backgroundColor: colors.buttonSecondary,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  passkeyButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.buttonSecondaryText,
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
  errorText: {
    fontSize: 12,
    color: colors.textError,
    marginBottom: 4,
    marginLeft: 4,
  },
});
