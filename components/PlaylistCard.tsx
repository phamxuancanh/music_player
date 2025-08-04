import { LinearGradient } from "expo-linear-gradient";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";

import { Playlist } from "@/types/music";
import colors from "@/constants/colors";

interface PlaylistCardProps {
  playlist: Playlist;
  size?: "small" | "medium" | "large";
}

export default function PlaylistCard({
  playlist,
  size = "medium",
}: PlaylistCardProps) {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/playlist/${playlist.id}`);
  };

  const getSize = () => {
    switch (size) {
      case "small":
        return { width: 140, height: 140, titleSize: 14 };
      case "large":
        return { width: 200, height: 200, titleSize: 18 };
      default:
        return { width: 160, height: 160, titleSize: 16 };
    }
  };

  const { width, titleSize } = getSize();

  return (
    <TouchableOpacity
      style={[styles.container, { width }]}
      onPress={handlePress}
      testID="playlist-card"
    >
      <View style={[styles.imageContainer, { width, height: width }]}>
        <Image
          source={{ uri: playlist.coverImage }}
          style={styles.image}
          resizeMode="cover"
        />
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.3)"]}
          style={styles.gradient}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.title, { fontSize: titleSize }]} numberOfLines={1}>
          {playlist.title}
        </Text>
        <Text style={styles.description} numberOfLines={1}>
          {playlist.description}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 12,
    marginBottom: 16,
  },
  imageContainer: {
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 8,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  gradient: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: "50%",
  },
  textContainer: {
    width: "100%",
  },
  title: {
    color: colors.text.primary,
    fontWeight: "700",
    marginBottom: 4,
  },
  description: {
    color: colors.text.secondary,
    fontSize: 12,
  },
});
