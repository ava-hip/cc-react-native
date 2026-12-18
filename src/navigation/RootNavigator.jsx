import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AppHeader from "../component/AppHeader";
import FormationCatalogueScreen from "../screen/FormationCatalogueScreen"
import FormationDetailScreen from "../screen/FormationDetailScreen";
import QuoteRequestScreen from "../screen/QuoteRequestScreen";
import QuoteConfirmationScreen from "../screen/QuoteConfirmationScreen";

const Stack = createNativeStackNavigator();

function RootNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                header: (props) => <AppHeader {...props} />,
                contentStyle: { backgroundColor: "#F5F6F1" },
            }}
        >
            <Stack.Screen
                name="Catalogue"
                component={FormationCatalogueScreen}
                options={{title: "Catalogue" }}
            >
                
            </Stack.Screen>
            <Stack.Screen
                name="FormationDetail"
                component={FormationDetailScreen}
                options={{ title: "Formation" }}
            />
            <Stack.Screen
                name="QuoteRequest"
                component={QuoteRequestScreen}
                options={{ title: "Devis" }}
            />
            <Stack.Screen
                name="QuoteConfirmation"
                component={QuoteConfirmationScreen}
                options={{ gestureEnabled: false }}
            />
        </Stack.Navigator>
    );
};

export default RootNavigator;
