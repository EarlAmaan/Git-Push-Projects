package com.voting.votingapp.services;

import com.voting.votingapp.model.OptionVote;
import com.voting.votingapp.model.Poll;
import com.voting.votingapp.repositories.PollRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PollService {
    private final PollRepository pollRepository;

    public PollService(PollRepository pollRepository) {
        this.pollRepository = pollRepository;
    }

    public Poll createPoll(Poll poll){
        poll.setId(null);
        return pollRepository.save(poll);
    }

    public List<Poll> getAllPolls(){
        return pollRepository.findAll();
    }

    public Optional<Poll> getPollById(Long id) {
        return pollRepository.findById(id);
    }

    public void vote(Long pollId, int optionIndex) {
        // Get Poll from DB
        Poll poll = pollRepository.findById(pollId)
                .orElseThrow(()-> new RuntimeException("Poll Not Found"));

        // Get Options
        List<OptionVote> options= poll.getOptions();

        // If index not valid, show error
        if(optionIndex < 0 || optionIndex >= options.size()){
            throw new IllegalArgumentException("Invalid Option Index");
        }

        // Get Selected Option
        OptionVote selectedOption = options.get(optionIndex);

        // Increment Vote for selected option
        selectedOption.setVoteCount(selectedOption.getVoteCount() + 1);

        // Save Incremented Vote option in the DB
        pollRepository.save(poll);
    }
}
