import icons from "@/constants/icons";
import React from "react";
import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const SearchBar = () => {
  return (
    <View style={styles.searchBar} className=" bg-accent-200 border-1 border-primary-300">
      <Image source={icons.search} />
      <TextInput
        placeholder="Search"
        placeholderTextColor="#999"
        style={styles.input}
      />
      <TouchableOpacity>
        <Image source={icons.filter} />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    marginHorizontal: 8,
    fontSize: 18,
  },
});
