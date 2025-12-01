import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Catugery } from './catugery';

describe('Catugery', () => {
  let component: Catugery;
  let fixture: ComponentFixture<Catugery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Catugery]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Catugery);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
