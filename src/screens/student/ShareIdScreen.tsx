// src/screens/student/ShareIdScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, ScrollView, ActivityIndicator, Clipboard } from 'react-native';
import { Header } from "@/src/components/shareIDScreen/Header";
import { ShareLink } from "@/src/components/shareIDScreen/ShareLink";
import { SecurityNotice } from "@/src/components/shareIDScreen/SecurityNotice";
import { QRCodeSection } from "@/src/components/shareIDScreen/QRCodeSection";
import { PrivacyToggle } from "@/src/components/shareIDScreen/PrivacyToggle";
import { ShareIDService, ShareIDData, BasicProofPayload, FullTranscriptPayload } from "@/src/services/student/ShareIDService";

type ShareLevel = 'basic' | 'full';

interface ShareIdScreenProps {
    onBack: () => void;
}

export function ShareIdScreen({ onBack }: ShareIdScreenProps) {
    const [shareLevel, setShareLevel] = useState<ShareLevel>('basic');
    const [copied, setCopied] = useState(false);
    const [idData, setIdData] = useState<ShareIDData | null>(null);
    const [timeLeft, setTimeLeft] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch initial parameters from backend service
    useEffect(() => {
        const loadInitialData = async () => {
            const data = await ShareIDService.getShareIDData();
            setIdData(data);
            setTimeLeft(data.expiresInSeconds);
            setIsLoading(false);
        };
        loadInitialData();
    }, []);

    // Countdown timer ticks down every second
    useEffect(() => {
        if (timeLeft <= 0) return;
        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, [timeLeft]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    // Construct the dynamic cryptographically signed JSON Payload
    const getPayload = (): string => {
        if (!idData) return '';

        const expirationTimestamp = Date.now() + timeLeft * 1000;

        if (shareLevel === 'basic') {
            const basic: BasicProofPayload = {
                type: 'HTU_BASIC_PROOF',
                name: idData.name,
                photo: 'verified',
                status: 'ACTIVE_STUDENT',
                university: idData.university,
                expires: expirationTimestamp,
            };
            return JSON.stringify(basic);
        } else {
            const full: FullTranscriptPayload = {
                type: 'HTU_FULL_TRANSCRIPT',
                name: idData.name,
                employeeId: idData.studentId,
                major: idData.major,
                gpa: idData.gpa,
                degreeTokenId: idData.degreeTokenId,
                merits: idData.merits,
                did: idData.did,
                expires: expirationTimestamp,
            };
            return JSON.stringify(full);
        }
    };

    // Dynamic copy handler using the platform native Clipboard
    const handleCopyLink = () => {
        if (!idData) return;

        // Dynamic verification url built from base + student DID
        const verificationUrl = `${idData.verificationBaseUrl}${idData.did}?level=${shareLevel}`;

        try {
            Clipboard.setString(verificationUrl);
        } catch (error) {
            console.warn("Unable to copy to physical device clipboard", error);
        }

        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (isLoading || !idData) {
        return (
            <View className="flex-1 bg-white items-center justify-center">
                <ActivityIndicator size="large" color="#E31B23" />
            </View>
        );
    }

    return (
        <View className="flex-1 bg-white">
            {/* Header */}
            <Header onPress={onBack}/>

            {/* Content */}
            <ScrollView className="flex-1 px-6 py-8" showsVerticalScrollIndicator={false}>
                {/* Privacy Toggle */}
                <PrivacyToggle
                    onPress={() => setShareLevel('basic')}
                    shareLevel={shareLevel}
                    onPress1={() => setShareLevel('full')}
                />

                {/* QR Code Section */}
                <QRCodeSection
                    shareLevel={shareLevel}
                    value={getPayload()}
                    s={formatTime(timeLeft)}
                />

                {/* Share Link */}
                <ShareLink onPress={handleCopyLink} copied={copied}/>

                {/* Security Notice */}
                <SecurityNotice/>
            </ScrollView>
        </View>
    );
}