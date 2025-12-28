import React from 'react';
import { GluestackUIProvider } from '@gluestack-ui/themed';
import { config } from '@gluestack-ui/config'; // Default config
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { configureDesignSystem } from '../theme/configure';

// Initialize design system
configureDesignSystem();

interface ProvidersProps {
    children: React.ReactNode;
}

export const Providers: React.FC<ProvidersProps> = ({ children }) => {
    return (
        <SafeAreaProvider>
            <GluestackUIProvider config={config}>
                <NavigationContainer>
                    <StatusBar style="auto" />
                    {children}
                </NavigationContainer>
            </GluestackUIProvider>
        </SafeAreaProvider>
    );
};
