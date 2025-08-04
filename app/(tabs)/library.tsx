import { Filter, Plus } from "lucide-react-native";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import PlaylistCard from "@/components/PlaylistCard";
import colors from "@/constants/colors";
import { playlists } from "@/mocks/playlists";

export default function LibraryScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: insets.bottom + 80 }, // Extra padding for mini player
      ]}
      testID="library-screen"
    >
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>Your Library</Text>
          <View style={styles.headerButtons}>
            <TouchableOpacity style={styles.iconButton}>
              <Plus size={24} color={colors.text.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Filter size={24} color={colors.text.primary} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.filterChips}>
          <TouchableOpacity style={styles.chip}>
            <Text style={styles.chipText}>Playlists</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.chip}>
            <Text style={styles.chipText}>Artists</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.chip}>
            <Text style={styles.chipText}>Albums</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={playlists}
        renderItem={({ item }) => (
          <PlaylistCard playlist={item} size="medium" />
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.gridContainer}
        columnWrapperStyle={styles.gridRow}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    color: colors.text.primary,
    fontSize: 24,
    fontWeight: "bold",
  },
  headerButtons: {
    flexDirection: "row",
  },
  iconButton: {
    padding: 8,
    marginLeft: 8,
  },
  filterChips: {
    flexDirection: "row",
    marginBottom: 16,
  },
  chip: {
    backgroundColor: colors.background.elevated,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    marginRight: 8,
  },
  chipText: {
    color: colors.text.primary,
    fontSize: 14,
  },
  gridContainer: {
    paddingHorizontal: 8,
    paddingBottom: 16,
  },
  gridRow: {
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
});
