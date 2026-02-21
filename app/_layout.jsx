import { Stack } from "expo-router";

export default function Layout() {
    return (
        <Stack screenOptions={{headerShown: false}}
        >
            <Stack.Screen
                name="index"
                options={{ title: "HomePage" }}
            />
            <Stack.Screen
                name="addVisitor"
                options={{ title: "AddVisitor" }}
               
            />
            <Stack.Screen
                name="editVisitor"
                options={{ title: "EditVisitor" }}
            />
        </Stack>
    );
};