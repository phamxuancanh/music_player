import { useRouter } from "expo-router";
import { Clock, Download, Heart, LogOut, Settings, User } from "lucide-react-native";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import colors from "@/constants/colors";

export default function ProfileScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();

    const userProfile = {
        name: "John Doe",
        email: "john.doe@example.com",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop",
        followers: 1234,
        following: 567,
        playlists: 23,
    };

    const menuItems = [
        {
            id: "account",
            title: "Account",
            subtitle: "Email, password, privacy",
            icon: User,
            onPress: () => router.push("/account"),
        },
        {
            id: "settings",
            title: "Settings",
            subtitle: "App preferences, audio quality",
            icon: Settings,
            onPress: () => { },
        },
        {
            id: "liked",
            title: "Liked Songs",
            subtitle: "Your favorite tracks",
            icon: Heart,
            onPress: () => { },
        },
        {
            id: "downloads",
            title: "Downloads",
            subtitle: "Offline music",
            icon: Download,
            onPress: () => { },
        },
        {
            id: "recent",
            title: "Recently Played",
            subtitle: "Your listening history",
            icon: Clock,
            onPress: () => { },
        },
    ];

    return (
        <View style={styles.container}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={[
                    styles.contentContainer,
                    { paddingBottom: insets.bottom + 55 }, // Match tab bar height
                ]}
                showsVerticalScrollIndicator={false}
            >
                {/* Profile Info */}
                <View style={styles.profileSection}>
                    <Image source={{ uri: userProfile.avatar }} style={styles.avatar} />
                    <Text style={styles.userName}>{userProfile.name}</Text>
                    <Text style={styles.userEmail}>{userProfile.email}</Text>

                    <View style={styles.statsContainer}>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{userProfile.followers}</Text>
                            <Text style={styles.statLabel}>Followers</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{userProfile.following}</Text>
                            <Text style={styles.statLabel}>Following</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{userProfile.playlists}</Text>
                            <Text style={styles.statLabel}>Playlists</Text>
                        </View>
                    </View>
                </View>

                {/* Menu Items */}
                <View style={styles.menuSection}>
                    {menuItems.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.menuItem}
                            onPress={item.onPress}
                        >
                            <View style={styles.menuItemLeft}>
                                <View style={styles.menuIconContainer}>
                                    <item.icon size={20} color={colors.text.primary} />
                                </View>
                                <View style={styles.menuItemText}>
                                    <Text style={styles.menuItemTitle}>{item.title}</Text>
                                    <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
                                </View>
                            </View>
                            <Text style={styles.menuArrow}>›</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutButton}>
                    <LogOut size={20} color={colors.error} />
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.dark,
    },
    scrollView: {
        flex: 1,
    },
    contentContainer: {
        paddingTop: 16,
    },
    profileSection: {
        alignItems: "center",
        paddingHorizontal: 16,
        marginBottom: 32,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 16,
    },
    userName: {
        color: colors.text.primary,
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 4,
    },
    userEmail: {
        color: colors.text.secondary,
        fontSize: 16,
        marginBottom: 24,
    },
    statsContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    statItem: {
        alignItems: "center",
        flex: 1,
    },
    statNumber: {
        color: colors.text.primary,
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 4,
    },
    statLabel: {
        color: colors.text.secondary,
        fontSize: 14,
    },
    statDivider: {
        width: 1,
        height: 40,
        backgroundColor: colors.border,
        marginHorizontal: 16,
    },
    menuSection: {
        paddingHorizontal: 16,
        marginBottom: 32,
    },
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    menuItemLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },
    menuIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.background.elevated,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 16,
    },
    menuItemText: {
        flex: 1,
    },
    menuItemTitle: {
        color: colors.text.primary,
        fontSize: 16,
        fontWeight: "500",
        marginBottom: 2,
    },
    menuItemSubtitle: {
        color: colors.text.secondary,
        fontSize: 14,
    },
    menuArrow: {
        color: colors.text.secondary,
        fontSize: 18,
        fontWeight: "bold",
    },
    logoutButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 16,
        marginHorizontal: 16,
        borderRadius: 8,
        backgroundColor: colors.background.elevated,
    },
    logoutText: {
        color: colors.error,
        fontSize: 16,
        fontWeight: "500",
        marginLeft: 8,
    },
}); 