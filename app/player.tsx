import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { ChevronDown, ListMusic, Music } from "lucide-react-native";
import { useRouter } from "expo-router";

import { usePlayer } from "@/hooks/player-store";
import colors from "@/constants/colors";
import PlayerControls from "@/components/PlayerControls";
import LyricsView from "@/components/LyricsView";

export default function PlayerScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { currentTrack, position } = usePlayer();
  const [dominantColor, setDominantColor] = useState("rgba(30,30,30,0.8)");
  const [showLyrics, setShowLyrics] = useState(false);

  useEffect(() => {
    // In a real app, you would extract the dominant color from the album art
    // For this demo, we'll use a random dark color
    const randomColor = () => {
      const r = Math.floor(Math.random() * 60);
      const g = Math.floor(Math.random() * 60);
      const b = Math.floor(Math.random() * 60);
      return `rgba(${r},${g},${b},0.8)`;
    };

    if (currentTrack) {
      setDominantColor(randomColor());
    }
  }, [currentTrack]);

  if (!currentTrack) {
    router.back();
    return null;
  }

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
      testID="player-screen"
    >
      <LinearGradient
        colors={[dominantColor, colors.background.dark]}
        style={styles.background}
      />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => router.back()}
        >
          <ChevronDown size={24} color={colors.text.primary} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Now Playing</Text>

        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => setShowLyrics(!showLyrics)}
        >
          {showLyrics ? (
            <Music size={24} color={colors.primary} />
          ) : (
            <ListMusic size={24} color={colors.text.primary} />
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.contentContainer}>
        {showLyrics ? (
          <LyricsView
            lyrics={currentTrack.lyrics || []}
            currentTime={position}
          />
        ) : (
          <View style={styles.albumContainer}>
            <TouchableOpacity
              onPress={() => setShowLyrics(true)}
              style={styles.albumTouchable}
            >
              <Image
                source={{ uri: currentTrack.albumArt }}
                style={styles.albumArt}
                resizeMode="cover"
              />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.trackInfo}>
        <Text style={styles.trackTitle}>{currentTrack.title}</Text>
        <Text style={styles.artistName}>{currentTrack.artist.name}</Text>
      </View>

      <PlayerControls />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  headerButton: {
    padding: 8,
  },
  headerTitle: {
    color: colors.text.primary,
    fontSize: 14,
    fontWeight: "500",
  },
  contentContainer: {
    flex: 1,
    marginTop: 16,
    marginBottom: 24,
  },
  albumContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  albumTouchable: {
    borderRadius: 8,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  albumArt: {
    width: 300,
    height: 300,
    borderRadius: 8,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  trackInfo: {
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  trackTitle: {
    color: colors.text.primary,
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  artistName: {
    color: colors.text.secondary,
    fontSize: 18,
    textAlign: "center",
  },
});
