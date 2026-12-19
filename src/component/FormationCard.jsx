import { Pressable, StyleSheet, Text, Image, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getCategories } from "../utils/formation";
import { Ionicons } from "@expo/vector-icons";
import { getCategoryIcon } from "../utils/categoryIcons";

import colors from "../theme/colors";

const FormationCard = ({ formation }) => {
    const navigation = useNavigation();
    const [category, subcategory] = getCategories(formation);
    const badges = [
        formation.cpfCode && "CPF",
        formation.certification && "Certifiante",
    ].filter(Boolean);

    return (
        <Pressable
            style={styles.container}
            onPress={() =>
                navigation.navigate("FormationDetail", { slug: formation.slug })
            }
        >
            <View style={styles.icon}>
                <Ionicons
                    name={getCategoryIcon(category)}
                    size={32}
                    color={colors.accent}
                />
            </View>
            <View style={styles.content}>
                <Text style={styles.category} numberOfLines={1}>{[category, subcategory].filter(Boolean).join(" · ")}</Text>
                <Text style={styles.title}>{formation.title}</Text>
                <Text style={styles.timePrice}>
                    {formation.duration} jours · dès {formation.standardPrice} €
                </Text>
                {badges.length > 0 && (
                    <Text style={styles.cpfCertif}>{badges.join(" · ")}</Text>
                )}
            </View>
        </Pressable>
    );
};

export default FormationCard;

const styles = StyleSheet.create({
    container: {
        borderColor: colors.border,
        borderWidth: 2,
        backgroundColor: colors.surface,
        padding: 10,
        marginHorizontal: 5,
        borderRadius: 15,
        flexDirection: "row",
        gap: 10,
        alignItems: 'center'
    },
    content: {
        flex: 1
    },
    category: {
        fontSize: 10,
    },
    title: {
        fontSize: 16,
        fontWeight: "bold",
    },
    timePrice: {
        fontSize: 12,
        color: colors.textMuted,
    },
    cpfCertif: {
        fontSize: 12,
        color: colors.textMuted,
    },
});
