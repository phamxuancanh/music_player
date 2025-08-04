import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ChevronRight } from "lucide-react-native";
import { useRouter } from "expo-router";

import colors from "@/constants/colors";

interface SectionHeaderProps {
  title: string;
  onSeeAll?: () => void;
  route?: string;
}

export default function SectionHeader({
  title,
  onSeeAll,
  route,
}: SectionHeaderProps) {
  const router = useRouter();

  const handleSeeAll = () => {
    if (route) {
      router.push(route as any);
    } else if (onSeeAll) {
      onSeeAll();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {(onSeeAll || route) && (
        <TouchableOpacity style={styles.seeAllButton} onPress={handleSeeAll}>
          <Text style={styles.seeAllText}>See All</Text>
          <ChevronRight size={16} color={colors.text.secondary} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 16,
    marginTop: 24,
  },
  title: {
    color: colors.text.primary,
    fontSize: 22,
    fontWeight: "bold",
  },
  seeAllButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  seeAllText: {
    color: colors.text.secondary,
    fontSize: 14,
    marginRight: 4,
  },
});
