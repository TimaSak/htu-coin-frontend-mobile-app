export interface GateInfo {
    id: string;
    name: string;
}

export interface AccessResult {
    granted: boolean;
    message: string;
}

export const AccessTabService = {
    // 1. Simulates the phone's Bluetooth/NFC detecting a nearby gate
    detectNearbyGate: async (): Promise<GateInfo> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const gates = [
                    { id: 'lib-main', name: 'Library Entrance' },
                    { id: 'gym-1', name: 'Main Gym Gate' },
                    { id: 'lab-304', name: 'Lab Building A' } // We will hardcode this one to fail
                ];
                // Pick a random gate to simulate walking around campus
                const randomGate = gates[Math.floor(Math.random() * gates.length)];
                resolve(randomGate);
            }, 2500); // Takes 2.5 seconds to "find" a gate
        });
    },

    // 2. Simulates sending the user's DID to the gate for verification
    requestAccess: async (gateId: string): Promise<AccessResult> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                if (gateId === 'lab-304') {
                    // Simulate a rejection for the restricted lab
                    resolve({ granted: false, message: 'Restricted Area. Clearance level too low.' });
                } else {
                    // Simulate a success for other gates
                    resolve({ granted: true, message: 'Access Granted' });
                }
            }, 800); // 800ms network processing time
        });
    }
};