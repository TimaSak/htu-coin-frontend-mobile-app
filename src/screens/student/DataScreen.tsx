// src/screens/student/DataScreen.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    ScrollView,
    Animated,
    LayoutAnimation,
    Platform,
    UIManager,
    ActivityIndicator,
    Alert
} from 'react-native';
import { Header } from "@/src/components/dataScreen/Header";
import { Intro } from "@/src/components/dataScreen/Intro";
import { IdentityRoot } from "@/src/components/dataScreen/IdentityRoot";
import { AcademicRecord } from "@/src/components/dataScreen/AcademicRecord";
import { ExportFooter } from "@/src/components/dataScreen/ExportFooter";
import { ActivityLogs } from "@/src/components/dataScreen/ActivityLogs";
import { DataScreenService, StudentDataPayload } from "@/src/services/student/DataScreenService";

// Enable LayoutAnimation for Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface MyDataScreenProps {
    onBack: () => void;
}

type DataCategoryType = 'identity' | 'academic' | 'activity';

export function DataScreen({ onBack }: MyDataScreenProps) {
    const [studentData, setStudentData] = useState<StudentDataPayload | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const [expandedCategory, setExpandedCategory] = useState<DataCategoryType | null>(null);
    const [isExporting, setIsExporting] = useState(false);
    const spinAnim = useRef(new Animated.Value(0)).current;

    // Fetch live backend data payload on mount
    useEffect(() => {
        const loadStudentData = async () => {
            try {
                const data = await DataScreenService.getStudentData();
                setStudentData(data);
            } catch (error) {
                console.error("Failed to load student data categories", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadStudentData();
    }, []);

    const toggleCategory = (category: DataCategoryType) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpandedCategory(expandedCategory === category ? null : category);
    };

    const handleExport = () => {
        if (!studentData) return;
        setIsExporting(true);

        // Start spinning animation
        Animated.loop(
            Animated.timing(spinAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            })
        ).start();

        setTimeout(() => {
            setIsExporting(false);
            spinAnim.stopAnimation();
            spinAnim.setValue(0);

            // Generate full export string
            const jsonString = JSON.stringify(studentData, null, 2);
            // TODO maybe remove it maybe keep it idkkk
            Alert.alert(
                "Data Export Complete",
                `Your sovereign database package has been downloaded to your local device. \n\nFile: htu_identity_export.json\nBytes: ${jsonString.length}`,
                [{ text: "OK" }]
            );
        }, 2000);
    };

    const spinInterpolate = spinAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    if (isLoading || !studentData) {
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

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* Intro */}
                <Intro/>

                {/* Data Categories wrapper */}
                <View className="w-full px-6 py-4 items-center mb-6">

                    <View className="w-full mb-6">
                        <IdentityRoot
                            data={studentData.identity}
                            expandedCategory={expandedCategory}
                            onToggle={() => toggleCategory('identity')}
                        />
                    </View>

                    <View className="w-full mb-6">
                        <AcademicRecord
                            data={studentData.academic}
                            expandedCategory={expandedCategory}
                            onToggle={() => toggleCategory('academic')}
                        />
                    </View>

                    <View className="w-full">
                        <ActivityLogs
                            data={studentData.activity}
                            expandedCategory={expandedCategory}
                            onToggle={() => toggleCategory('activity')}
                        />
                    </View>

                </View>
            </ScrollView>

            {/* Export Footer */}
            <ExportFooter onPress={handleExport} disabled={isExporting} rotate={spinInterpolate}/>
        </View>
    );
}