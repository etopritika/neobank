import React from "react";
import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LogOut } from "lucide-react-native";
import { usePrivy, useEmbeddedEthereumWallet } from "@privy-io/expo";
import { useAuth } from "../../../auth/context/AuthContext";
import { IconButton } from "~/components/ui";
import { UserInfoItem } from "../../components/UserInfoItem";
import { WalletItem } from "../../components/WalletItem";
import { DEFAULT_USER_ID, NO_WALLET_MESSAGE } from "../../constants/homeScreen";
import { colors } from "~/constants/colors";
import { styles } from "./HomeScreen.styles";

export const HomeScreen: React.FC = () => {
  const { signOut } = useAuth();
  const { user, isReady } = usePrivy();
  const { wallets } = useEmbeddedEthereumWallet();

  const userId = user?.id || DEFAULT_USER_ID;
  const hasWallets = isReady && wallets.length > 0;

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Home</Text>
          <IconButton
            icon={<LogOut size={20} color={colors.primaryText} />}
            size="medium"
            onPress={handleLogout}
          />
        </View>

        <ScrollView
          style={styles.infoSection}
          contentContainerStyle={styles.infoSectionContent}
          showsVerticalScrollIndicator={false}
        >
          <UserInfoItem label="User ID" value={userId} />

          <View style={styles.walletSection}>
            <Text style={styles.walletLabel}>
              Wallet Addresses {hasWallets && `(${wallets.length})`}
            </Text>
            {!isReady ? (
              <Text style={styles.noWalletText}>Loading wallets...</Text>
            ) : !hasWallets ? (
              <Text style={styles.noWalletText}>{NO_WALLET_MESSAGE}</Text>
            ) : (
              wallets.map((wallet, index) => (
                <WalletItem
                  key={wallet.address}
                  wallet={wallet}
                  index={index}
                  totalWallets={wallets.length}
                />
              ))
            )}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
