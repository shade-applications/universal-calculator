# Universal Calculator – Offline Tools

A multi-calculator utility app built with **React Native (Expo)**, **TypeScript**, **react-native-ui-lib**, and **gluestack-ui**.

## Features

- **GST Calculator**: Calculate GST inclusive/exclusive amounts.
- **EMI Calculator**: Calculate monthly EMI and total interest.
- **Discount Calculator**: Calculate final price after discount.
- **Percentage Calculator**: Simple percentage calculations.
- **Tip Calculator**: Calculate tip and total bill.
- **Offline**: Works without internet (except for ads).
- **Ads**: Integrated AdMob banner and interstitial ads.

## Tech Stack

- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **UI Component Libraries**: `react-native-ui-lib`, `@gluestack-ui/themed`
- **Navigation**: React Navigation (Stack)
- **Ads**: `react-native-google-mobile-ads`
- **Icons**: `lucide-react-native`

## Setup

1.  **Install dependencies**:
    ```bash
    bun install
    ```

2.  **Run the app**:
    ```bash
    npx expo start
    ```

## Project Structure

```
src/
  screens/      # Individual calculator screens
  components/   # Reusable UI components
  utils/        # Calculation logic & hooks
  theme/        # Design system tokens
  navigation/   # Stack navigator setup
```

## Building for Production

Follow the Expo guide for building Android/iOS apps:
https://docs.expo.dev/build/introduction/
