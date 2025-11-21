import React from "react";
import { View, StyleSheet } from "react-native";
import MenuButton from "./MenuButton";
const MenuBar = ({ items, activeItem, onChange }) => {
  return (
    <View style={styles.row}>
      {items.map((item) => (
        <MenuButton
          key={item}
          label={item}
          isActive={item == activeItem}
          onPress={() => onChange(item)}
        />
      ))}
    </View>
  );
};
const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 8 },
});
export default MenuBar;
