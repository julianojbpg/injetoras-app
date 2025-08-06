import { FontAwesome } from '@expo/vector-icons/';
import { Tabs } from "expo-router";
export default function RootLayout() {
    return (
        <Tabs>
            <Tabs.Screen
                options={{
                    headerShown: false,
                    tabBarIcon: () => {
                        return <FontAwesome name="bluetooth" />
                    }
                }}
                name="injetora"
            />
            <Tabs.Screen
                options={{
                    headerShown: false,
                    tabBarIcon: () => {
                        return <FontAwesome name="bluetooth" />
                    }
                }}
                name="molde"
            />
        </Tabs>
    )

}
