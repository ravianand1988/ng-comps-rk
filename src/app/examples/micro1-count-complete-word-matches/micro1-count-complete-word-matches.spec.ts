import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Micro1CountCompleteWordMatches } from './micro1-count-complete-word-matches';

describe('Micro1CountCompleteWordMatches', () => {
  let component: Micro1CountCompleteWordMatches;
  let fixture: ComponentFixture<Micro1CountCompleteWordMatches>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Micro1CountCompleteWordMatches],
    }).compileComponents();

    fixture = TestBed.createComponent(Micro1CountCompleteWordMatches);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
