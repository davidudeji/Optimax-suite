import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventorytargetComponent } from './inventorytarget.component';

describe('InventorytargetComponent', () => {
  let component: InventorytargetComponent;
  let fixture: ComponentFixture<InventorytargetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InventorytargetComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InventorytargetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
