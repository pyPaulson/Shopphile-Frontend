import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

const categories = ["All Categories", "Man", "Women", "Kids", "Sports"];

const CategoryCard = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.categoriesContainer}
    >
      {categories.map((cat, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.categoryButton,
            activeIndex === index
              ? styles.activeCategory
              : styles.inactiveCategory,
          ]}
          onPress={() => setActiveIndex(index)}
        >
          <Text
            style={[
              styles.categoryText,
              activeIndex === index
                ? styles.activeCategoryText
                : styles.inactiveCategoryText,
            ]}
          >
            {cat}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default CategoryCard;

const styles = StyleSheet.create({
  categoriesContainer: {
    flexDirection: "row",
    marginTop: 14,
  },
  categoryButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
  },
  activeCategory: {
    backgroundColor: "#F4B400",
  },
  inactiveCategory: {
    backgroundColor: "#F5F5F5",
  },
  categoryText: {
    fontSize: 13,
  },
  activeCategoryText: {
    color: "#fff",
    fontWeight: "600",
  },
  inactiveCategoryText: {
    color: "#333",
  },
});
