import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen } from '../screens/HomeScreen';
import { GstCalculator } from '../screens/GstCalculator';
import { EmiCalculator } from '../screens/EmiCalculator';
import { DiscountCalculator } from '../screens/DiscountCalculator';
import { PercentageCalculator } from '../screens/PercentageCalculator';
import { TipCalculator } from '../screens/TipCalculator';
import { colors } from '../theme/colors';

const Stack = createStackNavigator();

export const AppNavigator = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor: colors.surface,
                },
                headerTintColor: colors.text,
                headerTitleStyle: {
                    fontWeight: '600',
                },
            }}
        >
            <Stack.Screen
                name="Home"
                component={HomeScreen}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="GstCalculator"
                component={GstCalculator}
                options={{ title: 'GST Calculator' }}
            />
            <Stack.Screen
                name="EmiCalculator"
                component={EmiCalculator}
                options={{ title: 'EMI Calculator' }}
            />
            <Stack.Screen
                name="DiscountCalculator"
                component={DiscountCalculator}
                options={{ title: 'Discount Calculator' }}
            />
            <Stack.Screen
                name="PercentageCalculator"
                component={PercentageCalculator}
                options={{ title: 'Percentage Calculator' }}
            />
            <Stack.Screen
                name="TipCalculator"
                component={TipCalculator}
                options={{ title: 'Tip Calculator' }}
            />
        </Stack.Navigator>
    );
};
