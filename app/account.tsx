import { useRouter } from "expo-router";
import { Bell, Globe, Lock, LucideIcon, Moon, Shield, User, Volume2 } from "lucide-react-native";
import { useState } from "react";
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import colors from "@/constants/colors";

type MenuItem = {
    id: string;
    title: string;
    subtitle: string;
    icon: LucideIcon;
    onPress: () => void;
} | {
    id: string;
    title: string;
    subtitle: string;
    icon: LucideIcon;
    type: "switch";
    value: boolean;
    onPress: () => void;
};

export default function AccountScreen() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const [notifications, setNotifications] = useState(true);
    const [darkMode, setDarkMode] = useState(true);
    const [highQuality, setHighQuality] = useState(false);

    const accountSections = [
        {
            title: "Personal Information",
            items: [
                {
                    id: "profile",
                    title: "Edit Profile",
                    subtitle: "Change your name, email, and avatar",
                    icon: User,
                    onPress: () => { },
                },
                {
                    id: "password",
                    title: "Change Password",
                    subtitle: "Update your password",
                    icon: Lock,
                    onPress: () => { },
                },
            ] as MenuItem[],
        },
        {
            title: "Preferences",
            items: [
                {
                    id: "notifications",
                    title: "Push Notifications",
                    subtitle: "Get notified about new releases",
                    icon: Bell,
                    type: "switch" as const,
                    value: notifications,
                    onPress: () => setNotifications(!notifications),
                },
                {
                    id: "darkMode",
                    title: "Dark Mode",
                    subtitle: "Use dark theme",
                    icon: Moon,
                    type: "switch" as const,
                    value: darkMode,
                    onPress: () => setDarkMode(!darkMode),
                },
                {
                    id: "highQuality",
                    title: "High Quality Streaming",
                    subtitle: "Use more data for better quality",
                    icon: Volume2,
                    type: "switch" as const,
                    value: highQuality,
                    onPress: () => setHighQuality(!highQuality),
                },
            ] as MenuItem[],
        },
        {
            title: "Privacy & Security",
            items: [
                {
                    id: "privacy",
                    title: "Privacy Settings",
                    subtitle: "Control your data and privacy",
                    icon: Shield,
                    onPress: () => { },
                },
                {
                    id: "language",
                    title: "Language",
                    subtitle: "English (US)",
                    icon: Globe,
                    onPress: () => { },
                },
            ] as MenuItem[],
        },
    ];

    return (
        <View style={styles.container}>
            {/* Header */}
            {/* <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <ArrowLeft size={24} color={colors.text.primary} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Account</Text>
                <View style={styles.placeholder} />
            </View> */}

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={[
                    styles.contentContainer,
                    { paddingBottom: insets.bottom + 100 },
                ]}
                showsVerticalScrollIndicator={false}
            >
                {accountSections.map((section, sectionIndex) => (
                    <View key={section.title} style={styles.section}>
                        <Text style={styles.sectionTitle}>{section.title}</Text>
                        {section.items.map((item, itemIndex) => (
                            <TouchableOpacity
                                key={item.id}
                                style={[
                                    styles.menuItem,
                                    itemIndex === section.items.length - 1 && styles.lastMenuItem,
                                ]}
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
                                {"type" in item && item.type === "switch" ? (
                                    <Switch
                                        value={item.value}
                                        onValueChange={item.onPress}
                                        trackColor={{ false: colors.border, true: colors.primary }}
                                        thumbColor={colors.text.primary}
                                    />
                                ) : (
                                    <Text style={styles.menuArrow}>›</Text>
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.dark,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingBottom: 16,
        backgroundColor: colors.background.dark,
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        color: colors.text.primary,
        fontSize: 18,
        fontWeight: "bold",
    },
    placeholder: {
        width: 40,
    },
    scrollView: {
        flex: 1,
    },
    contentContainer: {
        paddingTop: 8,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        color: colors.text.secondary,
        fontSize: 14,
        fontWeight: "600",
        textTransform: "uppercase",
        letterSpacing: 1,
        marginBottom: 12,
        paddingHorizontal: 16,
    },
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 16,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    lastMenuItem: {
        borderBottomWidth: 0,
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
}); 