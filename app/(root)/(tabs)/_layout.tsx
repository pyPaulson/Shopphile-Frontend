import icons from "@/constants/icons";
import { Tabs } from "expo-router";
import React from "react";
import { Image, Text, View } from "react-native";

const TabsLayout = () => {
  type TabIconProps = {
    focused: boolean;
    icon: any;
    title: string;
  };

  const TabIcon = ({ focused, icon, title }: TabIconProps) => {
    return (
      <View className="flex-1 mt-3 items-center flex-col">
        <Image
          source={icon}
          tintColor={focused ? "#F8BD20" : "#666876"}
          resizeMode="contain"
          className="size-5"
        />
        <Text
          className={`${
            focused
              ? "text-primary-100 w-full text-xs mt-1"
              : "text-neutral-500 font-lato text-xs w-full text-center mt-1"
          }`}
        >
          {title}
        </Text>
      </View>
    );
  };
  return (
    <Tabs
    screenOptions={{
      tabBarShowLabel: false,
      tabBarStyle: { height: 100 },
    }}
  >
    <Tabs.Screen
      name="index"
      options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={icons.home} focused={focused} title="Home" />
          ),
        }}
      />
    <Tabs.Screen
      name="discover"
      options={{
          title: "Discover",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={icons.discovery} focused={focused} title="Discover" />
          ),
        }}
      />
    <Tabs.Screen
      name="likes"
      options={{
          title: "Likes",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={icons.heart} focused={focused} title="Likes" />
          ),
        }}
      />
    <Tabs.Screen
      name="account"
      options={{
          title: "Account",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon icon={icons.user} focused={focused} title="Account" />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabsLayout;
