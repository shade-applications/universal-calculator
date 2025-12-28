import React from 'react';
import { Card, Text, View } from 'react-native-ui-lib';
import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';

interface ResultItemProps {
    label: string;
    value: string;
    isTotal?: boolean;
}

const ResultItem: React.FC<ResultItemProps> = ({ label, value, isTotal }) => (
    <View style={[styles.itemContainer, isTotal && styles.totalContainer]}>
        <Text style={[styles.label, isTotal && styles.totalLabel]}>{label}</Text>
        <Text style={[styles.value, isTotal && styles.totalValue]}>{value}</Text>
    </View>
);

interface ResultBoxProps {
    results: { label: string; value: string; isTotal?: boolean }[];
}

export const ResultBox: React.FC<ResultBoxProps> = ({ results }) => {
    if (!results || results.length === 0) return null;

    return (
        <Card style={styles.card} elevation={2} enableShadow={false}>
            {results.map((item, index) => (
                <ResultItem
                    key={index}
                    label={item.label}
                    value={item.value}
                    isTotal={item.isTotal}
                />
            ))}
        </Card>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.l,
        padding: spacing.m,
        marginTop: spacing.l,
        borderWidth: 1,
        borderColor: colors.border,
    },
    itemContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.s,
    },
    totalContainer: {
        marginTop: spacing.s,
        paddingTop: spacing.s,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        marginBottom: 0,
    },
    label: {
        color: colors.textSecondary,
        fontSize: 16,
    },
    value: {
        color: colors.text,
        fontSize: 18,
        fontWeight: '600',
    },
    totalLabel: {
        color: colors.text,
        fontWeight: '700',
        fontSize: 18,
    },
    totalValue: {
        color: colors.primary,
        fontWeight: '700',
        fontSize: 22,
    },
});
