import { Component, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-music-player',
  templateUrl: './music-player.html',
  styleUrl: './music-player.css',
})
export class MusicPlayer implements AfterViewInit, OnDestroy {
  @ViewChild('audioPlayer') audioPlayer!: ElementRef<HTMLAudioElement>;

  // Update this path to your actual audio file location
  protected readonly audioUrl = '/assets/music/yajoo-song.mp3';
  protected isPlaying = false;
  private audioElement?: HTMLAudioElement;

  ngAfterViewInit(): void {
    this.audioElement = this.audioPlayer?.nativeElement;

    if (this.audioElement) {
      this.audioElement.loop = true; // Enable looping

      this.audioElement.addEventListener('ended', () => {
        // With loop=true, this won't fire, but keeping for safety
        this.isPlaying = false;
      });
    }
  }

  ngOnDestroy(): void {
    // Clean up
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.removeEventListener('ended', () => {});
    }
  }

  protected togglePlayback(): void {
    if (!this.audioElement) return;

    if (this.isPlaying) {
      this.audioElement.pause();
    } else {
      this.audioElement.play().catch((error) => {
        console.error('Audio playback failed:', error);
        this.isPlaying = false;
      });
    }

    this.isPlaying = !this.isPlaying;
  }
}
