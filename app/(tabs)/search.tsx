import { useState } from "react";
import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import CategoryCard from "@/components/CategoryCard";
import SearchBar from "@/components/SearchBar";
import SectionHeader from "@/components/SectionHeader";
import TrackItem from "@/components/TrackItem";
import colors from "@/constants/colors";
import { categories } from "@/mocks/playlists";
import { tracks } from "@/mocks/tracks";

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTracks = searchQuery
    ? tracks.filter(
      (track) =>
        track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        track.artist.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    : [];

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: insets.bottom + 105 }, // Extra padding for mini player and taller tab bar
      ]}
      testID="search-screen"
    >
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Artists, songs, or podcasts"
      />

      {searchQuery ? (
        <FlatList
          data={filteredTracks}
          renderItem={({ item }) => (
            <TrackItem track={item} showAlbum={true} tracks={filteredTracks} />
          )}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={() => (
            <Text style={styles.resultsText}>
              {filteredTracks.length} results found
            </Text>
          )}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                No results found for &quot;{searchQuery}&quot;
              </Text>
              <Text style={styles.emptySubtext}>
                Check the spelling or try different keywords
              </Text>
            </View>
          )}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <SectionHeader title="Browse all" />
          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
  },
  listContent: {
    paddingBottom: 16,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  resultsText: {
    color: colors.text.secondary,
    fontSize: 14,
    marginHorizontal: 16,
    marginVertical: 12,
  },
  emptyContainer: {
    padding: 24,
    alignItems: "center",
  },
  emptyText: {
    color: colors.text.primary,
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    textAlign: "center",
  },
  emptySubtext: {
    color: colors.text.secondary,
    fontSize: 14,
    textAlign: "center",
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    justifyContent: "space-between",
  },
});
