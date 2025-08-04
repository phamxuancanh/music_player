import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react-native";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import colors from "@/constants/colors";
import { usePlayer } from "@/hooks/player-store";

export default function MiniPlayer() {
  const router = useRouter();
  const {
    currentTrack,
    playerState,
    position,
    duration,
    togglePlay,
    playNext,
    playPrevious,
  } = usePlayer();

  const progress = duration > 0 ? position / duration : 0;

  if (!currentTrack) return null;

  const handlePress = () => {
    router.push("/player");
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.9}
      testID="mini-player"
    >
      <LinearGradient
        colors={[colors.background.card, colors.background.elevated]}
        style={styles.background}
      />

      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${Math.min(progress * 100, 100)}%` },
          ]}
        />
      </View>

      <View style={styles.content}>
        <Image
          source={{ uri: currentTrack.albumArt }}
          style={styles.albumArt}
        />

        <View style={styles.trackInfo}>
          <Text style={styles.title} numberOfLines={1}>
            {currentTrack.title}
          </Text>
          <Text style={styles.artist} numberOfLines={1}>
            {currentTrack.artist.name}
          </Text>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={playPrevious}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <SkipBack size={20} color={colors.text.primary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.playButton} onPress={togglePlay}>
            {playerState === "playing" ? (
              <Pause size={20} color={colors.text.primary} />
            ) : (
              <Play
                size={20}
                color={colors.text.primary}
                fill={colors.text.primary}
              />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlButton}
            onPress={playNext}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <SkipForward size={20} color={colors.text.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 85,
    left: 0,
    right: 0,
    height: 64,
    marginHorizontal: 8,
    marginBottom: 8,
    borderRadius: 8,
    overflow: "hidden",
  },
  background: {
    ...StyleSheet.absoluteFillObject,
  },
  progressBar: {
    height: 2,
    width: "100%",
    backgroundColor: colors.background.darker,
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
  },
  content: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
  },
  albumArt: {
    width: 48,
    height: 48,
    borderRadius: 4,
    marginRight: 12,
  },
  trackInfo: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    color: colors.text.primary,
    fontSize: 14,
    fontWeight: "600",
  },
  artist: {
    color: colors.text.secondary,
    fontSize: 12,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
  },
  controlButton: {
    padding: 8,
  },
  playButton: {
    padding: 8,
    marginHorizontal: 4,
  },
});
