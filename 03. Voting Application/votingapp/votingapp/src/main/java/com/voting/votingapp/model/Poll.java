package com.voting.votingapp.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
public class Poll {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String question;

    @ElementCollection //JPA Annotation not from Lombok. This will create a new table along with the existing Poll table by the name of Poll_options.
    private List<OptionVote> options = new ArrayList<>();

//    @ElementCollection //Poll_votes table will be created
//    private List<Long> votes = new ArrayList<>();
}
