export interface OptionVote{    
    optionText: string;  // optionText: string;
    voteCount: number; // votes: number;
}

export interface Poll {
    id: number;
    question: string;
    options: OptionVote[];
}
