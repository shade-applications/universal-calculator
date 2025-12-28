import React, { useState } from 'react';
import { View, Text, TextField, Button, Switch } from 'react-native-ui-lib';
import { StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ResultBox } from '../components/ResultBox';
import { AdWrapper } from '../components/AdWrapper';
import { calculateGST } from '../utils/calculations';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { useInterstitialAd } from '../utils/useInterstitialAd';

export const GstCalculator = () => {
    const [amount, setAmount] = useState('');
    const [rate, setRate] = useState('18');
    const [isInclusive, setIsInclusive] = useState(true);
    const [result, setResult] = useState<any>(null);
    const { showInterstitial } = useInterstitialAd();
    const [calcCount, setCalcCount] = useState(0);

    const handleCalculate = () => {
        const amt = parseFloat(amount);
        const r = parseFloat(rate);
        if (!isNaN(amt) && !isNaN(r)) {
            const res = calculateGST(amt, r, isInclusive);
            setResult(res);

            const newCount = calcCount + 1;
            setCalcCount(newCount);
            if (newCount % 3 === 0) {
                showInterstitial();
            }
        }
    };

    const gstRates = [5, 12, 18, 28];

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.inputContainer}>
                    <Text h3 style={styles.sectionTitle}>Amount</Text>
                    <TextField
                        placeholder="Enter Amount"
                        keyboardType="numeric"
                        value={amount}
                        onChangeText={setAmount}
                        style={styles.input}
                        fieldStyle={styles.fieldStyle}
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Text h3 style={styles.sectionTitle}>GST Rate (%)</Text>
                    <View style={styles.ratesGrid}>
                        {gstRates.map((r) => (
                            <Button
                                key={r}
                                label={`${r}%`}
                                size="small"
                                outline={parseFloat(rate) !== r}
                                backgroundColor={parseFloat(rate) === r ? colors.primary : 'transparent'}
                                color={parseFloat(rate) === r ? colors.surface : colors.primary}
                                onPress={() => setRate(r.toString())}
                                style={styles.rateButton}
                            />
                        ))}
                    </View>
                    <TextField
                        placeholder="Custom Rate"
                        keyboardType="numeric"
                        value={rate}
                        onChangeText={setRate}
                        style={[styles.input, { marginTop: spacing.s }]}
                        fieldStyle={styles.fieldStyle}
                    />
                </View>

                <View style={styles.switchContainer}>
                    <Text text70>GST Inclusive?</Text>
                    <Switch value={isInclusive} onValueChange={setIsInclusive} onColor={colors.primary} />
                </View>

                <Button
                    label="Calculate"
                    size="large"
                    onPress={handleCalculate}
                    backgroundColor={colors.primary}
                    style={styles.calculateButton}
                />

                {result && (
                    <ResultBox
                        results={[
                            { label: 'Net Amount', value: result.netAmount.toFixed(2) },
                            { label: 'GST Amount', value: result.gstAmount.toFixed(2) },
                            { label: 'Total Amount', value: result.totalAmount.toFixed(2), isTotal: true },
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
    ratesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.s,
    },
    rateButton: {
        minWidth: 60,
        marginBottom: spacing.s,
        borderRadius: borderRadius.m,
    },
    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.l,
        paddingVertical: spacing.s,
    },
    calculateButton: {
        borderRadius: borderRadius.l,
        marginBottom: spacing.l,
    },
});
