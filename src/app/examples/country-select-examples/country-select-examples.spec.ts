import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CountrySelectExamples } from './country-select-examples';

describe('CountrySelectExamples', () => {
  let component: CountrySelectExamples;
  let fixture: ComponentFixture<CountrySelectExamples>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CountrySelectExamples],
    }).compileComponents();

    fixture = TestBed.createComponent(CountrySelectExamples);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
