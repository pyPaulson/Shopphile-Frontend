import { View, Text, StyleSheet } from "react-native";
import React from "react";

const BannerCard = () => {
  return (
    <View style={styles.bannerCard} className="bg-accent-100">
      <Text>BannerCard</Text>
    </View>
  );
};

export default BannerCard;


const styles = StyleSheet.create({
       bannerCard: {
       height: 180,
       width: '95%',
       margin: 13,
       }
})