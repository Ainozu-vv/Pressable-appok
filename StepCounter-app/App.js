import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import CounterDisplay from "./CounterDisplay";
import IconButton from "./IconButton";

export default function App() {
  const [count, setCount] = useState(0);

  const inc = () => setCount((c) => c + 1);
  const dec = () => setCount((c) => Math.max(0, c - 1));
  const reset = () => setCount(0);

  return (
    <View style={styles.container}>
      <CounterDisplay value={count} />
      <View style={styles.row}>
        <IconButton label="-" onPress={dec} />
        <IconButton label="Reset" onPress={reset} variant="secondary" />
        <IconButton label="+" onPress={inc} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: "24",
  },
  row: { flexDirection: "row", gap: 12 },
});
