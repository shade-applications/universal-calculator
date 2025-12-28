import { Colors, Typography, Spacings } from 'react-native-ui-lib';
import { colors } from './colors';
import { spacing } from './spacing';

export const configureDesignSystem = () => {
    Colors.loadColors({
        primary: colors.primary,
        secondary: colors.secondary,
        text: colors.text,
        textSecondary: colors.textSecondary,
        background: colors.background,
        surface: colors.surface,
        error: colors.error,
        success: colors.success,
        warning: colors.warning,
        border: colors.border,
    });

    Typography.loadTypographies({
        h1: { fontSize: 32, fontWeight: '700', lineHeight: 40 },
        h2: { fontSize: 24, fontWeight: '700', lineHeight: 32 },
        h3: { fontSize: 20, fontWeight: '600', lineHeight: 28 },
        body: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
        caption: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
    });

    Spacings.loadSpacings({
        xs: spacing.xs,
        s: spacing.s,
        m: spacing.m,
        l: spacing.l,
        xl: spacing.xl,
        xxl: spacing.xxl,
    });
};
