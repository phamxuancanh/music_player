import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Category } from "@/types/music";
import { categories, playlists } from "@/mocks/playlists";
import colors from "@/constants/colors";
import PlaylistCard from "@/components/PlaylistCard";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [category, setCategory] = useState<Category | null>(null);

  useEffect(() => {
    if (id) {
      const foundCategory = categories.find((c) => c.id === id);
      if (foundCategory) {
        setCategory(foundCategory);
      }
    }
  }, [id]);

  if (!category) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  // Filter playlists randomly for demo purposes
  // In a real app, you would have category-specific playlists
  const categoryPlaylists = playlists.filter(
    (_, index) => index % 2 === Number(id) % 2
  );

  return (
    <View style={styles.container} testID="category-screen">
      <View style={styles.header}>
        <Text style={styles.title}>{category.name}</Text>
      </View>

      <FlatList
        data={categoryPlaylists}
        renderItem={({ item }) => (
          <PlaylistCard playlist={item} size="medium" />
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 80 }, // Extra padding for mini player
        ]}
        columnWrapperStyle={styles.row}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: colors.text.primary,
    fontSize: 16,
  },
  header: {
    padding: 16,
  },
  title: {
    color: colors.text.primary,
    fontSize: 24,
    fontWeight: "bold",
  },
  content: {
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  row: {
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
});
