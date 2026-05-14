// src/components/student/dataScreen/ActivityLogs.tsx
import React from "react";
import { View } from "react-native";
import { ActivityStat } from "@/src/components/dataScreen/ActivityStat";
import { DataField } from "@/src/components/dataScreen/DataField";
import { PixelIcon } from "@/src/assets/PixelIcon";
import { DataCategory } from "@/src/components/dataScreen/DataCategory";
import { ActivityData } from "@/src/services/student/DataScreenService";

interface ActivityLogsProps {
    data: ActivityData;
    expandedCategory: "identity" | "academic" | "activity" | null;
    onToggle: () => void;
}

export function ActivityLogs({ data, expandedCategory, onToggle }: ActivityLogsProps) {
    return (
        <DataCategory
            id="activity"
            icon={<PixelIcon type="door" size={32} color="#E31B23" />}
            title="Activity Logs"
            subtitle="Your campus access history"
            isExpanded={expandedCategory === "activity"}
            onToggle={onToggle}
        >
            <View className="gap-3 pt-5">
                {data.logs.map((log, idx) => (
                    <ActivityStat
                        key={idx}
                        facility={log.facility}
                        visits={log.visits}
                        lastVisit={log.lastVisit}
                    />
                ))}
                <View className="pt-3 mt-1 border-t border-gray-200 gap-3">
                    <DataField label="Total Check-ins" value={data.totalCheckIns.toString()} mono />
                    <DataField label="Most Frequent Location" value={data.mostFrequentLocation} />
                    <DataField label="Data Retention Period" value={data.dataRetentionPeriod} />
                </View>
            </View>
        </DataCategory>
    );
}