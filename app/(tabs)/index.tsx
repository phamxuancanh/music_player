import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import CategoryCard from "@/components/CategoryCard";
import PlaylistCard from "@/components/PlaylistCard";
import SectionHeader from "@/components/SectionHeader";
import colors from "@/constants/colors";
import {
  categories,
  featuredPlaylists,
  recentlyPlayed,
} from "@/mocks/playlists";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.contentContainer,
        { paddingBottom: insets.bottom + 105 }, // Extra padding for mini player and taller tab bar
      ]}
      showsVerticalScrollIndicator={false}
      testID="home-screen"
    >
      <View style={styles.header}>
        <Text style={styles.greeting}>Good afternoon</Text>
      </View>

      <SectionHeader title="Recently played" route="/recent" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      >
        {recentlyPlayed.map((playlist) => (
          <PlaylistCard key={playlist.id} playlist={playlist} size="medium" />
        ))}
      </ScrollView>

      <SectionHeader title="Made for you" route="/featured" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      >
        {featuredPlaylists.map((playlist) => (
          <PlaylistCard key={playlist.id} playlist={playlist} size="large" />
        ))}
      </ScrollView>

      <SectionHeader title="Browse categories" route="/categories" />
      <FlatList
        data={categories}
        renderItem={({ item }) => <CategoryCard category={item} />}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
  },
  contentContainer: {
    paddingTop: 16,
  },
  header: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  greeting: {
    color: colors.text.primary,
    fontSize: 24,
    fontWeight: "bold",
  },
  horizontalList: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
});
