export interface ScanResult {
    success: boolean;
    title: string;
    message: string;
}

export const ScanQRService = {
    // Simulates sending the scanned QR string to the backend for validation
    processQRCode: async (qrData: string): Promise<ScanResult> => {
        return new Promise((resolve) => {
            // Simulate a 1.5-second network request to the backend
            setTimeout(() => {
                // For demo purposes: Let's pretend some QR codes are expired/invalid.
                // In reality, your backend validates the payload/cryptographic signature.
                const isSuccess = Math.random() > 0.3; // 70% chance of success

                if (isSuccess) {
                    resolve({
                        success: true,
                        title: "Verification Successful",
                        message: "Attendance recorded for Computer Architecture (CS-301)."
                    });
                } else {
                    resolve({
                        success: false,
                        title: "Invalid QR Code",
                        message: "This code is expired or does not belong to the HTU system."
                    });
                }
            }, 1500);
        });
    }
};