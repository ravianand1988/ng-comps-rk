import { Component, computed, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-micro1-count-complete-word-matches',
  styleUrl: './micro1-count-complete-word-matches.scss',
  templateUrl: './micro1-count-complete-word-matches.html',
})
export class Micro1CountCompleteWordMatches {
  source = 'cat scatter cat, Cat! cat.';
  pattern = 'cat';

  requirements = Object.freeze([
    'Match complete words only.',
    'Spaces and punctuation (.,!?) are word boundaries.',
    'Matching is case-sensitive.',
    'Handle empty source strings.',
    'Handle patterns at the beginning and end.',
  ]);

  sourceSignal = signal(this.source);
  patternSignal = signal(this.pattern);

  public onPatternChange(event: Event) {
    this.patternSignal.set((event.target as HTMLInputElement).value);
  }

  public setSourceSignal(event: Event) {
    this.sourceSignal.set((event.target as HTMLInputElement).value);
  }

  public countResultComputed = computed(() => {
    return this._countWordMatches(this.sourceSignal(), this.patternSignal());
  });

  // public countResult = () => {
  //   return this._countWordMatches(this.source, this.pattern);
  // };

  private _countWordMatches(source: string, pattern: string): number {
    let count = 0;

    if (!source || !pattern) {
      return count;
    }

    // const regX = new RegExp(`^|[\\s.,!?]${pattern}(?=$|)[\\s.,!?]`, 'g');
    // const regXCount = [...source.matchAll(regX)].length;
    // console.log('regX count: ', regXCount);

    count = source.split(/[\s.,!?]+/).filter((word) => word === pattern).length;
    return count;
  }
}
