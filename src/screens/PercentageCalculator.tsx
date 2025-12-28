import React, { useState } from 'react';
import { View, Text, TextField, Button } from 'react-native-ui-lib';
import { StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ResultBox } from '../components/ResultBox';
import { AdWrapper } from '../components/AdWrapper';
import { calculatePercentage } from '../utils/calculations';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { useInterstitialAd } from '../utils/useInterstitialAd';

export const PercentageCalculator = () => {
    const [value, setValue] = useState('');
    const [total, setTotal] = useState('');
    const [result, setResult] = useState<string | null>(null);
    const { showInterstitial } = useInterstitialAd();
    const [calcCount, setCalcCount] = useState(0);

    const handleCalculate = () => {
        const v = parseFloat(value);
        const t = parseFloat(total);

        if (!isNaN(v) && !isNaN(t)) {
            setResult(`${calculatePercentage(v, t)}%`);

            const newCount = calcCount + 1;
            setCalcCount(newCount);
            if (newCount % 3 === 0) {
                showInterstitial();
            }
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.inputContainer}>
                    <Text h3 style={styles.sectionTitle}>Value</Text>
                    <TextField
                        placeholder="Enter Value"
                        keyboardType="numeric"
                        value={value}
                        onChangeText={setValue}
                        style={styles.input}
                        fieldStyle={styles.fieldStyle}
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Text h3 style={styles.sectionTitle}>Total</Text>
                    <TextField
                        placeholder="Enter Total"
                        keyboardType="numeric"
                        value={total}
                        onChangeText={setTotal}
                        style={styles.input}
                        fieldStyle={styles.fieldStyle}
                    />
                </View>

                <Button
                    label="Calculate %"
                    size="large"
                    onPress={handleCalculate}
                    backgroundColor={colors.success}
                    style={styles.calculateButton}
                />

                {result && (
                    <ResultBox
                        results={[
                            { label: 'Result', value: result, isTotal: true },
                        ]}
                    />
                )}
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
    content: {
        padding: spacing.m,
    },
    sectionTitle: {
        marginBottom: spacing.s,
        color: colors.text,
    },
    inputContainer: {
        marginBottom: spacing.l,
    },
    input: {
        fontSize: 18,
        color: colors.text,
        padding: spacing.s,
    },
    fieldStyle: {
        borderBottomWidth: 1,
        borderColor: colors.border,
        paddingBottom: spacing.xs,
    },
    calculateButton: {
        borderRadius: borderRadius.l,
        marginBottom: spacing.l,
    },
});
