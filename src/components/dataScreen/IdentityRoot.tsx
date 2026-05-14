// src/components/student/dataScreen/IdentityRoot.tsx
import React from "react";
import { View } from "react-native";
import { PixelIcon } from "@/src/assets/PixelIcon";
import { DataCategory } from "@/src/components/dataScreen/DataCategory";
import { DataField } from "@/src/components/dataScreen/DataField";
import { IdentityData } from "@/src/services/student/DataScreenService";

interface IdentityRootProps {
    data: IdentityData;
    expandedCategory: "identity" | "academic" | "activity" | null;
    onToggle: () => void;
}

export function IdentityRoot({ data, expandedCategory, onToggle }: IdentityRootProps) {
    return (
        <DataCategory
            id="identity"
            icon={<PixelIcon type="checkmark" size={32} color="#E31B23" />}
            title="Identity Root"
            subtitle="Your DID and cryptographic keys"
            isExpanded={expandedCategory === "identity"}
            onToggle={onToggle}
        >
            <View className="gap-3 pt-3">
                <DataField label="DID" value={data.did} mono />
                <DataField label="Public Key" value={data.publicKey} mono />
                <DataField label="Wallet Address" value={data.walletAddress} mono />
                <DataField label="Network" value={data.network} />
                <DataField label="Account Created" value={data.accountCreated} />
            </View>
        </DataCategory>
    );
}