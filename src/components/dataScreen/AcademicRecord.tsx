// src/components/student/dataScreen/AcademicRecord.tsx
import React from "react";
import { View, Text } from "react-native";
import { DataField } from "@/src/components/dataScreen/DataField";
import { PixelIcon } from "@/src/assets/PixelIcon";
import { DataCategory } from "@/src/components/dataScreen/DataCategory";
import { MeritBadge } from "@/src/components/dataScreen/MeritBadge";
import { AcademicData } from "@/src/services/student/DataScreenService";

interface AcademicRecordProps {
    data: AcademicData;
    expandedCategory: "identity" | "academic" | "activity" | null;
    onToggle: () => void;
}

export function AcademicRecord({ data, expandedCategory, onToggle }: AcademicRecordProps) {
    return (
        <DataCategory
            id="academic"
            icon={<PixelIcon type="book" size={32} color="#E31B23" />}
            title="Academic Record"
            subtitle="Your degrees and credentials"
            isExpanded={expandedCategory === "academic"}
            onToggle={onToggle}
        >
            <View className="gap-3 pt-3">
                <DataField label="Degree" value={data.degree} />
                <DataField label="Status" value={data.status} />
                <DataField label="Expected Graduation" value={data.expectedGraduation} />
                <DataField label="GPA" value={data.gpa} mono />
                <DataField label="Credits Completed" value={data.creditsCompleted} />
                <View className="pt-2">
                    <Text className="text-sm font-bold text-gray-900 mb-2">Merits Earned</Text>
                    <View className="gap-1.5">
                        {data.merits.map((merit, idx) => (
                            <MeritBadge key={idx} name={merit.name} date={merit.date} />
                        ))}
                    </View>
                </View>
            </View>
        </DataCategory>
    );
}