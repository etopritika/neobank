import React from "react";
import { View, Text } from "react-native";
import { styles } from "./UserInfoItem.styles";

interface UserInfoItemProps {
  label: string;
  value: string;
}

export const UserInfoItem: React.FC<UserInfoItemProps> = ({ label, value }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};
