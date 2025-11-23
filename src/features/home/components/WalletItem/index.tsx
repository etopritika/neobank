import React from "react";
import { View, Text, Alert } from "react-native";
import * as Clipboard from "expo-clipboard";
import { Copy } from "lucide-react-native";
import { ConnectedEthereumWallet } from "@privy-io/expo";
import { IconButton } from "../../../../components/ui";
import { colors } from "~/constants/colors";
import { MIN_WALLETS_FOR_INDEX } from "../../constants/homeScreen";
import { styles } from "./WalletItem.styles";

interface WalletItemProps {
  wallet: ConnectedEthereumWallet;
  index: number;
  totalWallets: number;
}

export const WalletItem: React.FC<WalletItemProps> = ({
  wallet,
  index,
  totalWallets,
}) => {
  const handleCopyAddress = async () => {
    try {
      await Clipboard.setStringAsync(wallet.address);
      Alert.alert("Success", "Wallet address copied to clipboard");
    } catch (error) {
      Alert.alert("Error", "Failed to copy address");
    }
  };

  const shouldShowIndex = totalWallets >= MIN_WALLETS_FOR_INDEX;

  return (
    <View style={styles.container}>
      <View style={styles.addressInfo}>
        {shouldShowIndex && (
          <Text style={styles.walletIndex}>Wallet #{index + 1}</Text>
        )}
        <Text style={styles.addressText}>{wallet.address}</Text>
      </View>
      <IconButton
        icon={<Copy size={16} color={colors.buttonPrimaryText} />}
        size="small"
        onPress={handleCopyAddress}
        style={styles.copyButton}
      />
    </View>
  );
};
