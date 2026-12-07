import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Micro1MessageRecorder } from './micro1-message-recorder';

describe('Micro1MessageRecorder', () => {
  let component: Micro1MessageRecorder;
  let fixture: ComponentFixture<Micro1MessageRecorder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Micro1MessageRecorder],
    }).compileComponents();

    fixture = TestBed.createComponent(Micro1MessageRecorder);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
