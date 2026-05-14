/// <reference types="nativewind/types" />
import 'react-native';

// This forces TypeScript to accept className on all standard React Native components
declare module 'react-native' {
    interface ViewProps {
        className?: string;
    }
    interface TextProps {
        className?: string;
    }
    interface TouchableOpacityProps {
        className?: string;
    }
    interface ImageProps {
        className?: string;
    }
}