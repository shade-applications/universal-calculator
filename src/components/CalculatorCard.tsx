import React from 'react';
import { Card, Text, View, TouchableOpacity } from 'react-native-ui-lib';
import { StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { LucideIcon } from 'lucide-react-native';

interface CalculatorCardProps {
    title: string;
    icon: LucideIcon;
    onPress: () => void;
    color?: string;
}

export const CalculatorCard: React.FC<CalculatorCardProps> = ({
    title,
    icon: Icon,
    onPress,
    color = colors.primary,
}) => {
    return (
        <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={styles.container}>
            <Card style={styles.card} elevation={2} enableShadow={false}>
                <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
                    <Icon size={32} color={color} />
                </View>
                <Text h3 style={styles.title} numberOfLines={1}>
                    {title}
                </Text>
            </Card>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '48%',
        aspectRatio: 1,
        marginBottom: spacing.m,
    },
    card: {
        flex: 1,
        padding: spacing.m,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: borderRadius.l,
        backgroundColor: colors.surface,
    },
    iconContainer: {
        padding: spacing.m,
        borderRadius: borderRadius.full,
        marginBottom: spacing.s,
    },
    title: {
        marginTop: spacing.s,
        color: colors.text,
        textAlign: 'center',
    },
});
