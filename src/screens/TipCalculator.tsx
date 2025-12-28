import React, { useState } from 'react';
import { View, Text, TextField, Button } from 'react-native-ui-lib';
import { StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ResultBox } from '../components/ResultBox';
import { AdWrapper } from '../components/AdWrapper';
import { calculateTip } from '../utils/calculations';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { useInterstitialAd } from '../utils/useInterstitialAd';

export const TipCalculator = () => {
    const [bill, setBill] = useState('');
    const [tipRate, setTipRate] = useState('10');
    const [result, setResult] = useState<any>(null);
    const { showInterstitial } = useInterstitialAd();
    const [calcCount, setCalcCount] = useState(0);

    const handleCalculate = () => {
        const b = parseFloat(bill);
        const t = parseFloat(tipRate);

        if (!isNaN(b) && !isNaN(t)) {
            setResult(calculateTip(b, t));

            const newCount = calcCount + 1;
            setCalcCount(newCount);
            if (newCount % 3 === 0) {
                showInterstitial();
            }
        }
    };

    const commonTips = [10, 15, 20, 25];

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.inputContainer}>
                    <Text h3 style={styles.sectionTitle}>Bill Amount</Text>
                    <TextField
                        placeholder="Enter Bill Amount"
                        keyboardType="numeric"
                        value={bill}
                        onChangeText={setBill}
                        style={styles.input}
                        fieldStyle={styles.fieldStyle}
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Text h3 style={styles.sectionTitle}>Tip (%)</Text>
                    <View style={styles.ratesGrid}>
                        {commonTips.map((r) => (
                            <Button
                                key={r}
                                label={`${r}%`}
                                size="small"
                                outline={parseFloat(tipRate) !== r}
                                backgroundColor={parseFloat(tipRate) === r ? colors.error : 'transparent'}
                                color={parseFloat(tipRate) === r ? colors.surface : colors.error}
                                onPress={() => setTipRate(r.toString())}
                                style={styles.rateButton}
                            />
                        ))}
                    </View>
                    <TextField
                        placeholder="Custom Tip %"
                        keyboardType="numeric"
                        value={tipRate}
                        onChangeText={setTipRate}
                        style={[styles.input, { marginTop: spacing.s }]}
                        fieldStyle={styles.fieldStyle}
                    />
                </View>

                <Button
                    label="Calculate Tip"
                    size="large"
                    onPress={handleCalculate}
                    backgroundColor={colors.error}
                    style={styles.calculateButton}
                />

                {result && (
                    <ResultBox
                        results={[
                            { label: 'Tip Amount', value: result.tipAmount.toFixed(2) },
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
    calculateButton: {
        borderRadius: borderRadius.l,
        marginBottom: spacing.l,
    },
});
