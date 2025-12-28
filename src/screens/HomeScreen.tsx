import React from 'react';
import { View, Text, ScrollView } from 'react-native-ui-lib';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { CalculatorCard } from '../components/CalculatorCard';
import { AdWrapper } from '../components/AdWrapper';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { Calculator, Percent, BadgePercent, CreditCard, Coins } from 'lucide-react-native';

export const HomeScreen = () => {
    const navigation = useNavigation<any>();

    const tools = [
        { title: 'GST', icon: Calculator, screen: 'GstCalculator', color: colors.primary },
        { title: 'EMI', icon: CreditCard, screen: 'EmiCalculator', color: colors.secondary },
        { title: 'Discount', icon: BadgePercent, screen: 'DiscountCalculator', color: colors.warning },
        { title: 'Percentage', icon: Percent, screen: 'PercentageCalculator', color: colors.success },
        { title: 'Tip', icon: Coins, screen: 'TipCalculator', color: colors.error },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text h1 style={styles.headerTitle}>Universal</Text>
                    <Text h2 style={styles.headerSubtitle}>Calculator</Text>
                </View>

                <View style={styles.grid}>
                    {tools.map((tool, index) => (
                        <CalculatorCard
                            key={index}
                            title={tool.title}
                            icon={tool.icon}
                            color={tool.color}
                            onPress={() => navigation.navigate(tool.screen)}
                        />
                    ))}
                </View>
            </ScrollView>
            <AdWrapper />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        padding: spacing.m,
    },
    header: {
        marginBottom: spacing.xl,
        marginTop: spacing.l,
    },
    headerTitle: {
        color: colors.primary,
    },
    headerSubtitle: {
        color: colors.text,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
});
