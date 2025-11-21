import React from "react";
import { View, Text, StyleSheet } from "react-native";

const CounterDisplay = ({ value }) => {
  return (
    <View style={styles.box}>
      <Text style={styles.label}>Lépések száma</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};
const styles = StyleSheet.create({
  box: {
    padding: 24,
    borderRadius: 16,
    backgroundColor: "#1e293b",
    alignItems: "center",
  },
  label: { color: "#cbd5f5", fontSize: 16 },
  value: { color: "white", fontSize: 40, fontWeight: "bold" },
});
export default CounterDisplay;
