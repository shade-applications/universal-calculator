import { useEffect, useState } from 'react';
import { InterstitialAd, AdEventType, TestIds } from 'react-native-google-mobile-ads';

const adUnitId = __DEV__ ? TestIds.INTERSTITIAL : 'ca-app-pub-xxxxxxxxxxxxxxxx/zzzzzzzzzz';

const interstitial = InterstitialAd.createForAdRequest(adUnitId, {
    requestNonPersonalizedAdsOnly: true,
});

export const useInterstitialAd = () => {
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const unsubscribe = interstitial.addAdEventListener(AdEventType.LOADED, () => {
            setLoaded(true);
        });

        const unsubscribeClosed = interstitial.addAdEventListener(AdEventType.CLOSED, () => {
            setLoaded(false);
            interstitial.load(); // Reload for next time
        });

        // Start loading the interstitial straight away
        interstitial.load();

        return () => {
            unsubscribe();
            unsubscribeClosed();
        };
    }, []);

    const showInterstitial = () => {
        if (loaded) {
            interstitial.show();
        } else {
            // Log or handle not loaded state (optional)
            console.log('Ad not loaded yet');
        }
    };

    return { showInterstitial, isLoaded: loaded };
};
