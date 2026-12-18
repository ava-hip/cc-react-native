import { StyleSheet, ActivityIndicator, View, FlatList } from "react-native";
import { useEffect } from "react";
import FormationCard from "../component/FormationCard";
import ErrorState from "../component/ErrorState";
import useFormation from "../hook/useFormation";

const FormationsListScreen = () => {
    const { isIdle, isLoading, isError, formations, fetchFormations } = useFormation();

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
                CellRendererComponent={(item) => <FormationCard formation={item} />}
            />
        </View>
    );
}

export default FormationsListScreen;

const styles = StyleSheet.create({});
