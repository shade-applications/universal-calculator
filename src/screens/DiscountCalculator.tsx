import React, { useState } from 'react';
import { View, Text, TextField, Button } from 'react-native-ui-lib';
import { StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ResultBox } from '../components/ResultBox';
import { AdWrapper } from '../components/AdWrapper';
import { calculateDiscount } from '../utils/calculations';
import { colors } from '../theme/colors';
import { spacing, borderRadius } from '../theme/spacing';
import { useInterstitialAd } from '../utils/useInterstitialAd';

export const DiscountCalculator = () => {
    const [price, setPrice] = useState('');
    const [discount, setDiscount] = useState('');
    const [result, setResult] = useState<any>(null);
    const { showInterstitial } = useInterstitialAd();
    const [calcCount, setCalcCount] = useState(0);

    const handleCalculate = () => {
        const p = parseFloat(price);
        const d = parseFloat(discount);

        if (!isNaN(p) && !isNaN(d)) {
            setResult(calculateDiscount(p, d));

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
                    <Text h3 style={styles.sectionTitle}>Original Price</Text>
                    <TextField
                        placeholder="Enter Original Price"
                        keyboardType="numeric"
                        value={price}
                        onChangeText={setPrice}
                        style={styles.input}
                        fieldStyle={styles.fieldStyle}
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Text h3 style={styles.sectionTitle}>Discount Rate (%)</Text>
                    <TextField
                        placeholder="Enter Discount"
                        keyboardType="numeric"
                        value={discount}
                        onChangeText={setDiscount}
                        style={styles.input}
                        fieldStyle={styles.fieldStyle}
                    />
                </View>

                <Button
                    label="Calculate Discount"
                    size="large"
                    onPress={handleCalculate}
                    backgroundColor={colors.warning}
                    style={styles.calculateButton}
                />

                {result && (
                    <ResultBox
                        results={[
                            { label: 'Discount Amount', value: result.discountAmount.toFixed(2) },
                            { label: 'Final Price', value: result.finalPrice.toFixed(2), isTotal: true },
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
