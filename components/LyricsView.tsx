import React, { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { LyricLine } from "@/types/music";
import colors from "@/constants/colors";

interface LyricsViewProps {
  lyrics: LyricLine[];
  currentTime: number;
}

export default function LyricsView({ lyrics, currentTime }: LyricsViewProps) {
  const currentLyricIndex = useMemo(() => {
    if (!lyrics || lyrics.length === 0) return -1;

    // Find the current lyric line based on time
    for (let i = lyrics.length - 1; i >= 0; i--) {
      if (currentTime >= lyrics[i].time) {
        return i;
      }
    }
    return -1;
  }, [lyrics, currentTime]);

  if (!lyrics || lyrics.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.noLyricsContainer}>
          <Text style={styles.noLyricsText}>No lyrics available</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      testID="lyrics-scroll-view"
    >
      {lyrics.map((lyric, index) => {
        const isActive = index === currentLyricIndex;
        const isPast = index < currentLyricIndex;
        const isFuture = index > currentLyricIndex;

        return (
          <View key={index} style={styles.lyricLineContainer}>
            <Text
              style={[
                styles.lyricText,
                isActive && styles.activeLyricText,
                isPast && styles.pastLyricText,
                isFuture && styles.futureLyricText,
              ]}
              testID={`lyric-line-${index}`}
            >
              {lyric.text}
            </Text>
          </View>
        );
      })}

      {/* Add some bottom padding so the last lyric can scroll to center */}
      <View style={styles.bottomPadding} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  scrollContent: {
    paddingVertical: 20,
  },
  noLyricsContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  noLyricsText: {
    color: colors.text.secondary,
    fontSize: 16,
    fontStyle: "italic",
  },
  lyricLineContainer: {
    marginVertical: 8,
    minHeight: 32,
    justifyContent: "center",
  },
  lyricText: {
    fontSize: 18,
    lineHeight: 28,
    textAlign: "center",
    color: colors.text.secondary,
    transition: "color 0.3s ease",
  },
  activeLyricText: {
    color: colors.text.primary,
    fontSize: 20,
    fontWeight: "600",
    transform: [{ scale: 1.05 }],
  },
  pastLyricText: {
    color: colors.text.tertiary,
    opacity: 0.6,
  },
  futureLyricText: {
    color: colors.text.secondary,
    opacity: 0.8,
  },
  bottomPadding: {
    height: 100,
  },
});
