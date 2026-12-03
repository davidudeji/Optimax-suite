import { CommonModule } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartnersComponent } from './partners.component';

describe('PartnersComponent', () => {
  let fixture: ComponentFixture<PartnersComponent>;
  let component: PartnersComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PartnersComponent],
      imports: [CommonModule],
    }).compileComponents();

    fixture = TestBed.createComponent(PartnersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('renders duplicated decorative logo tracks and exposes partner names once', () => {
    const element = fixture.nativeElement as HTMLElement;
    const track = element.querySelector('.partner-track');
    const logos = element.querySelectorAll('.partner-logo');
    const accessibleNames = Array.from(element.querySelectorAll('.sr-only li'))
      .map((item) => item.textContent?.trim());

    expect(track?.getAttribute('aria-hidden')).toBe('true');
    expect(element.querySelectorAll('.partner-list').length).toBe(2);
    expect(logos.length).toBe(component.partnerLogos.length * 2);
    expect(logos[0].getAttribute('alt')).toBe('');
    expect(accessibleNames).toEqual(component.partners);
  });
});
