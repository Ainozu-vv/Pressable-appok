import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import MenuBar from "./MenuBar";

export default function App() {
  const [active, setActive] = useState("Home");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aktív menüpont:{active} </Text>
      <MenuBar
        items={["Home", "Profile", "Settings"]}
        activeItem={active}
        onChange={(item) => setActive(item)}
      />
      <View style={styles.contentBox}>
        <Text style={styles.contentText}>
          Itt jelen meg az {active} képernyő
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    gap: 24,
  },
  title: { fontSize: 20, fontWeight: "bold" },
  contentBox: {
    marginTop: 16,
    padding: 16,
    borderRadius: 8,
    backgroundColor: "#eee",
  },
  contentText: { fontSize: 16 },
});
