import { View, Text, Pressable, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const AppHeader = ({ navigation, back, options }) => {
    const insets = useSafeAreaInsets();
    const backLabel = options.headerBackTitle ?? back?.title;

    return (
        <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
            {back ? (
                <Pressable
                    onPress={navigation.goBack}
                    hitSlop={12}
                    style={styles.back}
                    accessibilityRole="button"
                    accessibilityLabel={`Retour : ${backLabel}`}
                >
                    <Ionicons name="arrow-back" size={18} color="#16271D" />
                    <Text style={styles.backLabel}>{backLabel}</Text>
                </Pressable>
            ) : (
                <View
                    style={[styles.container, { paddingTop: insets.top + 8 }]}
                >
                    <Text style={styles.logoLarge}>dawan.</Text>
                    <View style={styles.badge}>
                        <View style={styles.badgeDot} />
                        <Text style={styles.badgeText}>Catalogue Dawan</Text>
                    </View>
                </View>
            )}
        </View>
    );
};

export default AppHeader;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingBottom: 12,
        backgroundColor: "#F5F6F1",
    },
    back: { flexDirection: "row", alignItems: "center", gap: 6 },
    backLabel: { fontSize: 15, fontWeight: "500", color: "#16271D" },
    logo: { fontSize: 18, fontWeight: "800", color: "#16271D" },
    logoLarge: {
        fontSize: 28,
        fontWeight: "800",
        color: "#16271D",
        letterSpacing: -0.5,
    },
    badge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 999,
        backgroundColor: "#E8ECE3",
    },
    badgeDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: "#3A7D44",
    },
    badgeText: { fontSize: 11, color: "#16271D" },
});
