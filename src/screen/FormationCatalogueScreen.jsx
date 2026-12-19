import {
    StyleSheet,
    ActivityIndicator,
    View,
    FlatList,
    TextInput,
    Text,
} from "react-native";
import { useEffect } from "react";
import FormationCard from "../component/FormationCard";
import ErrorState from "../component/ErrorState";
import useFormation from "../hook/useFormation";
import { getCategories } from "../utils/formation";
import colors from "../theme/colors";
import { EvilIcons } from "@expo/vector-icons";

const FormationsListScreen = () => {
    const { isIdle, isLoading, isError, formations, fetchFormations } =
        useFormation();

    useEffect(() => {
        fetchFormations();
    }, []);

    if (isIdle || isLoading) return <ActivityIndicator />;
    if (isError) return <ErrorState onRetry={fetchFormations} />;

    return (
        <View style={styles.container}>
            <FlatList
                data={formations}
                keyExtractor={(formation) => formation.slug}
                renderItem={({ item }) => <FormationCard formation={item} />}
                ItemSeparatorComponent={() => (
                    <View style={{ height: 16 }}></View>
                )}
                ListHeaderComponent={() => (
                    <View>
                        <View></View>
                        <View style={styles.searchbox}>
                            <EvilIcons name="search" size={24} color="black" />
                            <TextInput
                                style={styles.searchInput}
                                placeholder="Rechercher une formation"
                                underlineColorAndroid="transparent"
                                clearButtonMode="while-editing"
                            />
                        </View>
                        <Text style={styles.title}>Les formations</Text>
                    </View>
                )}
            />
        </View>
    );
};

export default FormationsListScreen;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 15,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        paddingTop: 5,
        paddingBottom: 10,
    },
    searchbox: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingHorizontal: 12,
        height: 48,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: 15,
        backgroundColor: colors.surface,
    },
    searchInput: {
        flex: 1,
        height: "100%",
        fontSize: 15,
        color: colors.text,
    },
});
