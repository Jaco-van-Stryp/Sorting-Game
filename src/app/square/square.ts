import { Component, computed, OnInit, signal } from '@angular/core';
import { Bar } from '../bar/bar';
import { CdkDrag, CdkDropList, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-square',
  imports: [Bar, CdkDrag, CdkDropList],
  templateUrl: './square.html',
  styleUrl: './square.css',
})
export class Square implements OnInit {
  listOfHeights: number[] = [];
  scoreCounter = 0;
  startingNumber = 2;
  totalMoves = 0;
  roundMoves = 0;
  secondsRemaining = signal(300);
  intervalId: any;

  ngOnInit() {
    this.populateListOfHeights(this.startingNumber);
    this.startTimer();
  }

  gameOver() {
    alert('Game Over!\nScore = ' + this.scoreCounter + '\nTotal Moves = ' + this.totalMoves);
    this.scoreCounter = 0;
    this.roundMoves = 0;
    this.startingNumber = 2;
    this.secondsRemaining.set(300);
    this.populateListOfHeights(this.startingNumber);
    this.startTimer();
  }

  startTimer() {
    this.playSound('start');
    this.intervalId = setInterval(() => {
      this.secondsRemaining.update((s) => (s > 0 ? s - 1 : 0));
      if (this.secondsRemaining() === 0) {
        clearInterval(this.intervalId);
        this.gameOver();
      }
    }, 1000);
  }

  formattedTime = computed(() => {
    const totalSeconds = this.secondsRemaining();
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  });

  ngOnDestroy() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  populateListOfHeights(listSize: number) {
    this.listOfHeights = [];
    for (let i = 0; i < listSize; i++) {
      this.listOfHeights.push(this.getRandomHeight());
    }
  }

  getRandomHeight() {
    var randNumber = this.getRandomNumber();
    while (randNumber < 15) {
      randNumber = this.getRandomNumber();
    }
    return randNumber;
  }

  getRandomNumber() {
    return Math.random() * 100;
  }

  drop(event: CdkDragDrop<number[]>) {
    moveItemInArray(this.listOfHeights, event.previousIndex, event.currentIndex);
    this.roundMoves++;
    this.totalMoves++;
    if (this.isEverythingSorted()) {
      this.playSound('win');
      this.scoreCounter++;
      this.populateListOfHeights(this.startingNumber + this.scoreCounter);
      this.roundMoves = 0;
    } else {
      this.playSound('move');
    }
  }

  playSound(sound: soundType) {
    if (sound == 'move')
      this.playAudioSound('https://cdn.freesound.org/previews/849/849886_17559721-lq.mp3');
    if (sound == 'start')
      this.playAudioSound('https://cdn.freesound.org/previews/567/567208_5479102-lq.mp3');
    if (sound == 'win')
      this.playAudioSound('https://cdn.freesound.org/previews/717/717771_11611892-lq.mp3');
  }

  playAudioSound(source: string) {
    let audio = new Audio();
    audio.src = source;
    audio.load();
    audio.play();
  }

  isEverythingSorted() {
    var lastNumber = this.listOfHeights[0];
    for (let i = 1; i < this.listOfHeights.length; i++) {
      if (this.listOfHeights[i] < lastNumber) {
        return false;
      }
      lastNumber = this.listOfHeights[i];
    }
    return true;
  }
}

type soundType = 'move' | 'win' | 'start' | 'game-over';
