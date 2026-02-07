import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ChatListScreen } from '../screens/ChatList/ChatListScreen';
import { ChatDetailScreen } from '../screens/ChatDetail/ChatDetailScreen';
import { theme } from '../theme';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="ChatList"
                screenOptions={{
                    headerShown: false, // Hide default headers
                    animation: 'slide_from_right', // Smooth transitions
                    contentStyle: {
                        backgroundColor: theme.colors.background,
                    },
                    statusBarStyle: 'light', // Match dark theme
                }}
            >
                <Stack.Screen
                    name="ChatList"
                    component={ChatListScreen}
                />
                <Stack.Screen
                    name="ChatDetail"
                    component={ChatDetailScreen}
                    options={{ headerShown: false }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
