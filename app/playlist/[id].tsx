import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Play } from "lucide-react-native";

import { Playlist } from "@/types/music";
import { playlists } from "@/mocks/playlists";
import colors from "@/constants/colors";
import TrackItem from "@/components/TrackItem";
import { TouchableOpacity } from "react-native-gesture-handler";
import { usePlayer } from "@/hooks/player-store";

export default function PlaylistScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [playlist, setPlaylist] = useState<Playlist | null>(null);
  const { playTrack } = usePlayer();

  useEffect(() => {
    if (id) {
      const foundPlaylist = playlists.find((p) => p.id === id);
      if (foundPlaylist) {
        setPlaylist(foundPlaylist);
      }
    }
  }, [id]);

  if (!playlist) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  const handlePlayAll = () => {
    if (playlist.tracks.length > 0) {
      playTrack(playlist.tracks[0], playlist.tracks);
    }
  };

  return (
    <View style={styles.container} testID="playlist-screen">
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 80 }, // Extra padding for mini player
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <LinearGradient
            colors={["rgba(0,0,0,0.6)", colors.background.dark]}
            style={styles.gradient}
          />
          <Image
            source={{ uri: playlist.coverImage }}
            style={styles.coverImage}
            resizeMode="cover"
          />
          <View style={styles.headerContent}>
            <Text style={styles.title}>{playlist.title}</Text>
            <Text style={styles.description}>{playlist.description}</Text>
            <Text style={styles.details}>
              {playlist.createdBy} • {playlist.tracks.length} songs
            </Text>
          </View>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity style={styles.playButton} onPress={handlePlayAll}>
            <Play size={20} color={colors.black} fill={colors.black} />
            <Text style={styles.playButtonText}>Play</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tracksList}>
          {playlist.tracks.map((track, index) => (
            <TrackItem
              key={track.id}
              track={track}
              index={index}
              tracks={playlist.tracks}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
  },
  scrollContent: {
    flexGrow: 1,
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
    height: 300,
    position: "relative",
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  coverImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  headerContent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    zIndex: 2,
  },
  title: {
    color: colors.text.primary,
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  description: {
    color: colors.text.secondary,
    fontSize: 16,
    marginBottom: 8,
  },
  details: {
    color: colors.text.secondary,
    fontSize: 14,
  },
  controls: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  playButton: {
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  playButtonText: {
    color: colors.black,
    fontWeight: "bold",
    marginLeft: 8,
  },
  tracksList: {
    paddingTop: 8,
  },
});
