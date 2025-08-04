import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import {
  Heart,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
} from "lucide-react-native";
import { useState } from "react";

import { usePlayer } from "@/hooks/player-store";
import colors from "@/constants/colors";

export default function PlayerControls() {
  const {
    playerState,
    togglePlay,
    playNext,
    playPrevious,
    position,
    duration,
    seekTo,
  } = usePlayer();

  const [isShuffle, setIsShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState(0); // 0: off, 1: repeat all, 2: repeat one
  const [isLiked, setIsLiked] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleSeek = (value: number) => {
    seekTo(value * duration);
  };

  const toggleShuffle = () => {
    setIsShuffle(!isShuffle);
  };

  const toggleRepeat = () => {
    setRepeatMode((repeatMode + 1) % 3);
  };

  const toggleLike = () => {
    setIsLiked(!isLiked);
  };

  return (
    <View style={styles.container}>
      <View style={styles.progressContainer}>
        <TouchableOpacity
          style={styles.progressBarContainer}
          activeOpacity={1}
          onPress={(event) => {
            const { locationX } = event.nativeEvent;
            const containerWidth = 300; // Approximate container width
            const progress = locationX / containerWidth;
            handleSeek(Math.max(0, Math.min(1, progress)));
          }}
        >
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.min((position / duration) * 100, 100)}%` },
              ]}
            />
          </View>
          <View
            style={[
              styles.progressThumb,
              { left: `${Math.min((position / duration) * 100, 100)}%` },
            ]}
          />
        </TouchableOpacity>

        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>{formatTime(position)}</Text>
          <Text style={styles.timeText}>{formatTime(duration)}</Text>
        </View>
      </View>

      <View style={styles.controlsRow}>
        <TouchableOpacity style={styles.sideButton} onPress={toggleShuffle}>
          <Shuffle
            size={20}
            color={isShuffle ? colors.primary : colors.text.secondary}
          />
        </TouchableOpacity>

        <View style={styles.mainControls}>
          <TouchableOpacity style={styles.skipButton} onPress={playPrevious}>
            <SkipBack size={24} color={colors.text.primary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.playButton} onPress={togglePlay}>
            {playerState === "playing" ? (
              <Pause size={24} color={colors.black} />
            ) : (
              <Play size={24} color={colors.black} fill={colors.black} />
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.skipButton} onPress={playNext}>
            <SkipForward size={24} color={colors.text.primary} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.sideButton} onPress={toggleRepeat}>
          <Repeat
            size={20}
            color={repeatMode > 0 ? colors.primary : colors.text.secondary}
          />
          {repeatMode === 2 && <Text style={styles.repeatOneText}>1</Text>}
        </TouchableOpacity>
      </View>

      <View style={styles.extraControls}>
        <TouchableOpacity onPress={toggleLike}>
          <Heart
            size={20}
            color={isLiked ? colors.primary : colors.text.secondary}
            fill={isLiked ? colors.primary : "transparent"}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 24,
    marginTop: 20,
  },
  progressContainer: {
    width: "100%",
    marginBottom: 8,
  },
  progressBarContainer: {
    height: 20,
    width: "100%",
    justifyContent: "center",
    position: "relative",
  },
  progressBar: {
    height: 4,
    width: "100%",
    backgroundColor: colors.background.elevated,
    borderRadius: 2,
  },
  progressThumb: {
    position: "absolute",
    top: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginLeft: -4,
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  timeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  timeText: {
    color: colors.text.secondary,
    fontSize: 12,
  },
  controlsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 16,
  },
  sideButton: {
    padding: 8,
    position: "relative",
  },
  mainControls: {
    flexDirection: "row",
    alignItems: "center",
  },
  skipButton: {
    padding: 12,
  },
  playButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 24,
  },
  extraControls: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },
  repeatOneText: {
    position: "absolute",
    color: colors.primary,
    fontSize: 10,
    fontWeight: "bold",
    top: 14,
    left: 14,
  },
});
