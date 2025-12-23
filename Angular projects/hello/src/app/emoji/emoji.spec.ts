import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Emoji } from './emoji';
import { CommonModule } from '@angular/common';

describe('Emoji', () => {
  let component: Emoji;
  let fixture: ComponentFixture<Emoji>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Emoji, CommonModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Emoji);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});