import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Play } from "lucide-react-native";

import { Track } from "@/types/music";
import { usePlayer } from "@/hooks/player-store";
import colors from "@/constants/colors";

interface TrackItemProps {
  track: Track;
  index?: number;
  showAlbum?: boolean;
  tracks?: Track[];
}

export default function TrackItem({
  track,
  index,
  showAlbum = false,
  tracks = [],
}: TrackItemProps) {
  const { playTrack, currentTrack, playerState } = usePlayer();

  const isPlaying = currentTrack?.id === track.id && playerState === "playing";

  const handlePress = () => {
    playTrack(track, tracks.length > 0 ? tracks : [track]);
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      testID="track-item"
    >
      {index !== undefined && (
        <Text style={[styles.index, isPlaying && styles.activeText]}>
          {index + 1}
        </Text>
      )}

      <Image source={{ uri: track.albumArt }} style={styles.albumArt} />

      <View style={styles.infoContainer}>
        <Text
          style={[styles.title, isPlaying && styles.activeText]}
          numberOfLines={1}
        >
          {track.title}
        </Text>
        <Text style={styles.artist} numberOfLines={1}>
          {track.artist.name}
          {showAlbum && track.album ? ` • ${track.album}` : ""}
        </Text>
      </View>

      <View style={styles.rightContainer}>
        {isPlaying ? (
          <View style={styles.playingIndicator}>
            <Play size={16} color={colors.primary} fill={colors.primary} />
          </View>
        ) : (
          <Text style={styles.duration}>{formatDuration(track.duration)}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  index: {
    width: 24,
    color: colors.text.secondary,
    fontSize: 14,
    textAlign: "center",
    marginRight: 12,
  },
  albumArt: {
    width: 40,
    height: 40,
    borderRadius: 4,
    marginRight: 12,
  },
  infoContainer: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 4,
  },
  artist: {
    color: colors.text.secondary,
    fontSize: 14,
  },
  rightContainer: {
    marginLeft: 8,
    alignItems: "flex-end",
  },
  duration: {
    color: colors.text.secondary,
    fontSize: 14,
  },
  activeText: {
    color: colors.primary,
  },
  playingIndicator: {
    width: 16,
    height: 16,
  },
});
