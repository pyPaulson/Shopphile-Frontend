import Header from "@/components/Header";
import { StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView className="flex-1 pt-4 bg-accent-100">
      <StatusBar barStyle={"dark-content"} />
      <Header />

    </SafeAreaView>
  );
}
