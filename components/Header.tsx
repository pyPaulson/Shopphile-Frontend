import icons from "@/constants/icons";
import images from "@/constants/images";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import SearchBar from "./SearchBar";
import CategoryCard from "./CatCard";

const Header = () => {
  return (
    <View>
      <View style={styles.firstRow}>
        <View style={styles.leftSection}>
          <Image source={images.avatar} style={styles.avatar} />
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.deliverText} className="font-lato">Deliver to</Text>
            <View style={styles.row}>
              <Text style={styles.locationText} className="font-lato-black">Home</Text>
              <Image source={icons.bottomArrow} className="relative bottom-2 left-7 size-6" />
            </View>
          </View>
        </View>

        <View style={styles.iconGroup} className="pr-6 gap-5">
          <Image source={icons.notification} />
          <Image source={icons.bag} />
        </View>
      </View>

      <View style={styles.secondRow} className="mt-10 pl-6 pr-6">
       <SearchBar />
      </View>
      <View style={styles.thirdRow}>
       <CategoryCard />
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  firstRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  leftSection: {
    paddingLeft: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  deliverText: {
    fontSize: 12,
    color: "#999",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  iconGroup: {
    flexDirection: "row",
    alignItems: "center",
  },
  secondRow: {},
  thirdRow: {},
  avatarText: {},
});
