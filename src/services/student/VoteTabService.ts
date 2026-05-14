// src/services/student/VoteTabService.ts

export interface PollOption {
    id: string;
    name: string;
    description?: string;
}

export interface PollResult {
    optionId: string;
    votes: number;
    percentage: number;
}

export interface Poll {
    id: string;
    title: string;
    description: string;
    context?: string;
    options: PollOption[];
    endsIn: string;
    status: 'active' | 'ended';
    hasVoted: boolean;
    results?: PollResult[];
    userVote?: string;
    blockNumber?: string;
    explorerUrl?: string;
}

export interface VoteData {
    voteWeight: number;
    weightBreakdown: { source: string; value: number }[];
    polls: Poll[];
}

export const VoteTabService = {
    getStudentVoteData: async (): Promise<VoteData> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    voteWeight: 1.5,
                    weightBreakdown: [
                        {source: 'Base Vote', value: 1.0},
                        {source: 'Robotics Club Lead', value: 0.3},
                        {source: '100hrs Volunteering', value: 0.2},
                    ],
                    polls: [
                        {
                            id: 'gym-equipment',
                            title: 'Choose the new Gym Equipment',
                            description: 'Budget surplus allocation',
                            context: 'We have a budget surplus of $5,000. How should we spend it?',
                            endsIn: '2 hours',
                            status: 'active',
                            hasVoted: true,
                            options: [
                                {id: 'treadmills', name: 'New Treadmills', description: '3 commercial-grade machines'},
                                {
                                    id: 'weights',
                                    name: 'Free Weights Area',
                                    description: 'Complete dumbbell rack + bench'
                                },
                                {id: 'yoga', name: 'Yoga Studio', description: 'Mats, mirrors, and sound system'},
                            ],
                            results: [
                                {optionId: 'treadmills', votes: 450, percentage: 30},
                                {optionId: 'weights', votes: 900, percentage: 60},
                                {optionId: 'yoga', votes: 150, percentage: 10},
                            ]
                        },
                        {
                            id: 'rep-election',
                            title: 'Student Representative Election 2026',
                            description: 'Select the rep for the Faculty of AI',
                            endsIn: '4 hours',
                            status: 'active',
                            hasVoted: false,
                            options: [
                                {id: 'sarah', name: 'Sarah Al-Masri', description: 'CompSci Year 4'},
                                {id: 'omar', name: 'Omar Khalil', description: 'AI Engineering Year 3'},
                                {id: 'layla', name: 'Layla Hassan', description: 'Cybersecurity Year 4'},
                            ],
                        },
                        {
                            id: 'cafeteria',
                            title: 'Cafeteria Menu Update',
                            description: 'New meal options voting',
                            endsIn: 'Ended',
                            status: 'ended',
                            hasVoted: true,
                            userVote: 'option-b',
                            blockNumber: '992812',
                            explorerUrl: 'https://polygonscan.com/block/992812',
                            options: [
                                {id: 'option-a', name: 'More Vegetarian Options'},
                                {id: 'option-b', name: 'Extended Hours Until 10 PM'},
                                {id: 'option-c', name: 'International Cuisine Rotation'},
                            ],
                            results: [
                                {optionId: 'option-a', votes: 500, percentage: 25},
                                {optionId: 'option-b', votes: 1200, percentage: 60},
                                {optionId: 'option-c', votes: 300, percentage: 15},
                            ],
                        },
                    ]
                });
            }, 800);
        });
    },

    // A mock POST request for when the user submits a vote
    submitVote: async (pollId: string, optionId: string): Promise<boolean> => {
        return new Promise((resolve) => setTimeout(() => resolve(true), 1000));
    }
};