import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";

import { Category } from "@/types/music";
import colors from "@/constants/colors";

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/category/${category.id}`);
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      testID="category-card"
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: category.coverImage }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
      <Text style={styles.name}>{category.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 140,
    height: 100,
    marginRight: 12,
    marginBottom: 16,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: colors.background.elevated,
  },
  imageContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: "hidden",
    position: "absolute",
    right: -15,
    bottom: -15,
    transform: [{ rotate: "25deg" }],
  },
  image: {
    width: "100%",
    height: "100%",
  },
  name: {
    color: colors.text.primary,
    fontWeight: "700",
    fontSize: 16,
    padding: 16,
  },
});
