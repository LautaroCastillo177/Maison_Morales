import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactosbienComponent } from './contactosbien.component';

describe('ContactosbienComponent', () => {
  let component: ContactosbienComponent;
  let fixture: ComponentFixture<ContactosbienComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactosbienComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactosbienComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
