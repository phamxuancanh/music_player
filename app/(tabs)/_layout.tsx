import { Tabs, usePathname, useRouter } from "expo-router";
import { Home, Library, Search } from "lucide-react-native";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

import MiniPlayer from "@/components/MiniPlayer";
import colors from "@/constants/colors";
import { usePlayer } from "@/hooks/player-store";

export default function TabLayout() {
  const { currentTrack } = usePlayer();
  const hasPlayer = !!currentTrack;
  const router = useRouter();
  const pathname = usePathname();

  const userAvatar = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop";

  const renderHeaderRight = () => (
    <TouchableOpacity
      onPress={() => router.push("/profile")}
      style={styles.avatarButton}
    >
      <Image source={{ uri: userAvatar }} style={styles.avatar} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.text.secondary,
          tabBarStyle: {
            backgroundColor: colors.background.dark,
            borderTopColor: colors.border,
            height: 85,
            paddingBottom: 20,
            paddingTop: 8,
          },
          headerStyle: {
            backgroundColor: colors.background.dark,
          },
          headerTintColor: colors.text.primary,
          headerTitleStyle: {
            fontWeight: "bold",
          },
          tabBarLabelStyle: {
            fontSize: 12,
          },
          headerShown: true,
          headerRight: renderHeaderRight,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => <Home color={color} size={24} />,
          }}
        />
        <Tabs.Screen
          name="search"
          options={{
            title: "Search",
            tabBarIcon: ({ color }) => <Search color={color} size={24} />,
          }}
        />
        <Tabs.Screen
          name="library"
          options={{
            title: "Your Library",
            tabBarIcon: ({ color }) => <Library color={color} size={24} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            href: null, // Hide from tab bar
            headerShown: true, // Show header for profile
          }}
        />
        <Tabs.Screen
          name="account"
          options={{
            href: null, // Hide from tab bar
            headerShown: false, // Hide header for account
          }}
        />
      </Tabs>

      {hasPlayer && <MiniPlayer />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  avatarButton: {
    padding: 8,
    marginRight: 8,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
});
