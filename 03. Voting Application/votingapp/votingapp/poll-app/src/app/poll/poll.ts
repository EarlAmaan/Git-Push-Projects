import { Component, OnInit, Inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core'; // 1. Added ChangeDetectorRef
import { isPlatformBrowser } from '@angular/common';
import { PollService } from '../poll';
import { Poll } from '../poll.models';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-poll',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './poll.html',
  styleUrls: ['./poll.css'],
})
export class PollComponent implements OnInit {
  newPoll: Poll = {
    id: 0,
    question: '',
    options: [
      {optionText: '', voteCount: 0},
      {optionText: '', voteCount: 0},
    ]
  };

  polls: Poll[] = [];
  
  constructor(
    private pollService: PollService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private cdr: ChangeDetectorRef // 2. Inject ChangeDetectorRef here
  ) {}

  ngOnInit() : void {
    if (isPlatformBrowser(this.platformId)) {
      this.loadPolls();
    }
  }

  loadPolls(){
    this.pollService.getPolls().subscribe({
      next: (data) => {
        this.polls = data;
        
        // Force Angular to update the HTML immediately
        this.cdr.detectChanges(); 
      },
      error: (error) => {
        console.error('Error fetching polls:', error);
      }
    });
  }

  // createPoll(){
  //   this.pollService.createPoll(this.newPoll).subscribe({
  //     next: (createdPoll) => {
  //       this.polls.push(createdPoll);
  //       this.resetPoll();

  //       // Force Angular to update the UI
  //       this.cdr.detectChanges();
  //     },
  //     error: (error) => {
  //       console.error('Error Creating Polls:', error);
  //     }
  //   });
  // }

  createPoll() {
    // 1. Check if the question is empty (ignoring accidental spaces)
    if (!this.newPoll.question || this.newPoll.question.trim() === '') {
      alert("Please enter a poll question!");
      return; // Stop execution, don't send to backend
    }

    // 2. Filter out any options where the text is empty
    this.newPoll.options = this.newPoll.options.filter(
      opt => opt.optionText && opt.optionText.trim() !== ''
    );

    // 3. Ensure there are at least two valid options left
    if (this.newPoll.options.length < 2) {
      alert("Please provide at least 2 valid options.");
      // Optional: Add empty options back so the user can try again
      while (this.newPoll.options.length < 2) {
         this.newPoll.options.push({ optionText: '', voteCount: 0 });
      }
      return; 
    }

    // If it passes the checks, make the API call
    this.pollService.createPoll(this.newPoll).subscribe({
      next: (createdPoll) => {
        this.polls = [...this.polls, createdPoll];
        this.resetPoll();

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error Creating Polls:', error);
      }
    });
  }

  resetPoll(){
    this.newPoll = {
    id: 0,
    question: '',
    options: [
      {optionText: '', voteCount: 0},
      {optionText: '', voteCount: 0},
    ]
    };
  }

  vote(pollId: number, optionIndex: number){
    this.pollService.vote(pollId, optionIndex).subscribe({
      next: () => {
        const poll = this.polls.find(p => p.id === pollId);
        if(poll){
          // 1. Update the local data
          poll.options[optionIndex].voteCount++;
          
          // 2. Force Angular to update the HTML immediately
          this.cdr.detectChanges();
        }
      },
      error: (error) => {
        console.error('Error Voting on a Poll:', error);
      }
    });
  }

  addOption(){
    this.newPoll.options.push({optionText: '', voteCount: 0});
  }

  trackByIndex(index: number): number{
    return index;
  }
}