import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home implements AfterViewInit, OnDestroy {

  @ViewChild('videoA')
  private videoARef!: ElementRef<HTMLVideoElement>;

  @ViewChild('videoB')
  private videoBRef!: ElementRef<HTMLVideoElement>;

  activeVideo: 'A' | 'B' = 'A';

  private animationFrameId?: number;

  private idleMode = false;

  private readonly idleLoop = {
    start: 8.2,
    end: 9.6,
  };

  private readonly transitionDuration = 0.45;

  private transitioning = false;

  ngAfterViewInit(): void {
    this.watchVideo();
  }

  private watchVideo(): void {
    const activeVideo =
      this.activeVideo === 'A'
        ? this.videoARef.nativeElement
        : this.videoBRef.nativeElement;

    if (
      activeVideo.currentTime >=
      this.idleLoop.end - this.transitionDuration
    ) {
      this.switchVideo();
    }

    this.animationFrameId = requestAnimationFrame(() =>
      this.watchVideo()
    );
  }

  private switchVideo(): void {
    if (this.transitioning) {
      return;
    }

    this.transitioning = true;

    const current =
      this.activeVideo === 'A'
        ? this.videoARef.nativeElement
        : this.videoBRef.nativeElement;

    const next =
      this.activeVideo === 'A'
        ? this.videoBRef.nativeElement
        : this.videoARef.nativeElement;

    next.currentTime = this.idleLoop.start;

    void next.play();

    this.activeVideo =
      this.activeVideo === 'A'
        ? 'B'
        : 'A';

    window.setTimeout(() => {
      current.pause();

      this.transitioning = false;
      this.idleMode = true;
    }, this.transitionDuration * 1000);
  }
  onVideoLoaded(video: HTMLVideoElement): void {
    video.currentTime = 0;

    void video.play();
  }

  ngOnDestroy(): void {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }
}
