import React, { useState } from 'react';
import { View, Text, TextField, Button } from 'react-native-ui-lib';
import { StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ResultBox } from '../components/ResultBox';
import { AdWrapper } from '../components/AdWrapper';
import { calculateEMI } from '../utils/calculations';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { useInterstitialAd } from '../utils/useInterstitialAd';

export const EmiCalculator = () => {
    const [principal, setPrincipal] = useState('');
    const [rate, setRate] = useState('');
    const [tenure, setTenure] = useState('');
    const [result, setResult] = useState<any>(null);
    const { showInterstitial } = useInterstitialAd();
    const [calcCount, setCalcCount] = useState(0);

    const handleCalculate = () => {
        const p = parseFloat(principal);
        const r = parseFloat(rate);
        const t = parseFloat(tenure);

        if (!isNaN(p) && !isNaN(r) && !isNaN(t)) {
            setResult(calculateEMI(p, r, t));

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
                    <Text h3 style={styles.sectionTitle}>Principal Amount</Text>
                    <TextField
                        placeholder="Enter Loan Amount"
                        keyboardType="numeric"
                        value={principal}
                        onChangeText={setPrincipal}
                        style={styles.input}
                        fieldStyle={styles.fieldStyle}
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Text h3 style={styles.sectionTitle}>Interest Rate (% p.a)</Text>
                    <TextField
                        placeholder="Enter Interest Rate"
                        keyboardType="numeric"
                        value={rate}
                        onChangeText={setRate}
                        style={styles.input}
                        fieldStyle={styles.fieldStyle}
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Text h3 style={styles.sectionTitle}>Tenure (Months)</Text>
                    <TextField
                        placeholder="Enter Tenure in Months"
                        keyboardType="numeric"
                        value={tenure}
                        onChangeText={setTenure}
                        style={styles.input}
                        fieldStyle={styles.fieldStyle}
                    />
                </View>

                <Button
                    label="Calculate EMI"
                    size="large"
                    onPress={handleCalculate}
                    backgroundColor={colors.secondary}
                    style={styles.calculateButton}
                />

                {result && (
                    <ResultBox
                        results={[
                            { label: 'Monthly EMI', value: result.emi.toFixed(2), isTotal: true },
                            { label: 'Total Interest', value: result.totalInterest.toFixed(2) },
                            { label: 'Total Payment', value: result.totalPayment.toFixed(2) },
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
