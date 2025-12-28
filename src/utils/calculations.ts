export const calculateGST = (amount: number, rate: number, isInclusive: boolean) => {
    if (isInclusive) {
        const gstAmount = amount - (amount * (100 / (100 + rate)));
        const netAmount = amount - gstAmount;
        return {
            gstAmount: Number(gstAmount.toFixed(2)),
            netAmount: Number(netAmount.toFixed(2)),
            totalAmount: amount,
        };
    } else {
        const gstAmount = (amount * rate) / 100;
        const totalAmount = amount + gstAmount;
        return {
            gstAmount: Number(gstAmount.toFixed(2)),
            netAmount: amount,
            totalAmount: Number(totalAmount.toFixed(2)),
        };
    }
};

export const calculateEMI = (principal: number, riskRate: number, tenureMonths: number) => {
    const r = riskRate / 12 / 100;
    const emi = (principal * r * Math.pow(1 + r, tenureMonths)) / (Math.pow(1 + r, tenureMonths) - 1);
    const totalPayment = emi * tenureMonths;
    const totalInterest = totalPayment - principal;

    return {
        emi: Number(emi.toFixed(2)),
        totalInterest: Number(totalInterest.toFixed(2)),
        totalPayment: Number(totalPayment.toFixed(2)),
    };
};

export const calculateDiscount = (price: number, discountRate: number) => {
    const discountAmount = (price * discountRate) / 100;
    const finalPrice = price - discountAmount;
    return {
        discountAmount: Number(discountAmount.toFixed(2)),
        finalPrice: Number(finalPrice.toFixed(2)),
    };
};

export const calculatePercentage = (value: number, total: number) => {
    const percentage = (value / total) * 100;
    return Number(percentage.toFixed(2));
};

export const calculateTip = (billAmount: number, tipPercentage: number) => {
    const tipAmount = (billAmount * tipPercentage) / 100;
    const totalAmount = billAmount + tipAmount;
    return {
        tipAmount: Number(tipAmount.toFixed(2)),
        totalAmount: Number(totalAmount.toFixed(2)),
    };
};
