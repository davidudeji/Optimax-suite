import { Component, EventEmitter, OnDestroy, Output } from '@angular/core';
import { Validators, FormBuilder, ValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';
import { OnboardingService } from '../../onboarding.service';
import { Country, State, City } from 'country-state-city';

@Component({
  selector: 'app-business-info-step',
  templateUrl: './business-info-step.component.html',
  styleUrl: './business-info-step.component.scss'
})
export class BusinessInfoStepComponent implements OnDestroy {
  @Output() completed = new EventEmitter<void>();

  defaultImage = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr3jhpAFYpzxx39DRuXIYxNPXc0zI5F6IiMQ&s';

  // Country-State-City data from npm package
  countries: { name: string; isoCode: string }[] = Country.getAllCountries().map(c => ({
    name: c.name,
    isoCode: c.isoCode,
  }));
  states: { name: string; isoCode: string; countryCode: string }[] = [];
  cities: { name: string }[] = [];

  industries: { id: number; name: string }[] = [
    { id: 1,  name: 'Retail' },
    { id: 2,  name: 'Food & Beverage' },
    { id: 3,  name: 'Pharmacy & Health' },
    { id: 4,  name: 'Hospitality' },
    { id: 5,  name: 'Beauty & Personal Care' },
    { id: 6,  name: 'Automotive' },
    { id: 7,  name: 'Groceries & Food Stores' },
    { id: 8,  name: 'Entertainment & Events' },
    { id: 9,  name: 'Health & Fitness' },
    { id: 10, name: 'Fashion' },
    { id: 11, name: 'Electronics & Gadgets' },
    { id: 12, name: 'Construction & Hardware' },
    { id: 13, name: 'Education' },
    { id: 14, name: 'Home & Garden' },
    { id: 15, name: 'Arts & Crafts' },
    { id: 16, name: 'Wholesale Distribution' },
  ];

  currencies: { code: string; label: string }[] = [
    { code: 'NGN', label: 'Naira (₦)' },
    { code: 'USD', label: 'US Dollar ($)' },
    { code: 'EUR', label: 'Euro (€)' },
    { code: 'GBP', label: 'Pound Sterling (£)' },
  ];

  languages: string[] = ['English', 'Yoruba', 'Igbo', 'Hausa', 'French'];

  timeZones: { value: string; label: string }[] = [
    { value: 'Africa/Lagos',    label: 'Africa/Lagos (GMT+1)' },
    { value: 'UTC',             label: 'UTC' },
    { value: 'Africa/Accra',    label: 'Africa/Accra (GMT+0)' },
    { value: 'America/New_York', label: 'New York (GMT-5)' },
  ];

  form = this.fb.group({
    fullName:     [''],
    username:     [''],
    profileImage: [''],
    email:        ['', [Validators.required, Validators.email]],
    phoneNumber:  ['', [Validators.required, Validators.pattern(/^(?:0\d{10}|\+?[1-9]\d{9,14})$/)]],
    address:      ['', Validators.required],
    country:      ['', Validators.required],
    state:        ['', Validators.required],
    city:         ['', Validators.required],
    postalCode:   [''],
    industry:     ['', Validators.required],
    companyName:  ['', Validators.required],
    clientType:   ['', Validators.required],
    bio:          ['', Validators.required],
    currency:     ['', Validators.required],
    language:     ['', Validators.required],
    timeZone:     ['', Validators.required],
  });

  constructor(private fb: FormBuilder, private ob: OnboardingService) {
    const business = this.ob.business();
    if (business) {
      this.form.patchValue({
        fullName:     business.fullName,
        username:     business.username,
        profileImage: business.profileImage,
        email:        business.email,
        phoneNumber:  business.phoneNumber,
        address:      business.address,
        country:      business.country,
        state:        business.state,
        city:         business.city,
        postalCode:   business.postalCode,
        industry:     business.industry,
        companyName:  business.companyName,
        clientType:   business.clientType,
        bio:          business.bio,
        currency:     business.currency,
        language:     business.language,
        timeZone:     business.timeZone,
      });

      // Restore cascading dropdowns when patching saved data
      if (business.country) {
        const country = Country.getAllCountries().find(c => c.name === business.country);
        if (country) {
          this.states = State.getStatesOfCountry(country.isoCode).map(s => ({
            name: s.name,
            isoCode: s.isoCode,
            countryCode: s.countryCode,
          }));
        }
      }
      if (business.state && this.states.length) {
        const state = this.states.find(s => s.name === business.state);
        if (state) {
          this.cities = City.getCitiesOfState(state.countryCode, state.isoCode).map(c => ({
            name: c.name,
          }));
        }
      }
    }
  }

  ngOnDestroy(): void {
    this.ob.business.set(this.form.value as any);
  }

  get f() {
    return this.form.controls;
  }

  // ─── Country / State / City cascades ───────────────────────────────────────

  onCountrySelect(selected: { name: string; isoCode: string } | null): void {
    this.states = [];
    this.cities = [];
    this.form.patchValue({ state: '', city: '' });

    if (!selected) return;

    this.states = State.getStatesOfCountry(selected.isoCode).map(s => ({
      name: s.name,
      isoCode: s.isoCode,
      countryCode: s.countryCode,
    }));
  }

  onStateSelect(selected: { name: string; isoCode: string; countryCode: string } | null): void {
    this.cities = [];
    this.form.patchValue({ city: '' });

    if (!selected) return;

    this.cities = City.getCitiesOfState(selected.countryCode, selected.isoCode).map(c => ({
      name: c.name,
    }));
  }

  // ─── Image upload ───────────────────────────────────────────────────────────

  onImageUpload(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        this.form.patchValue({ profileImage: reader.result });
      }
    };
    reader.readAsDataURL(file);
  }

  // ─── Helpers ────────────────────────────────────────────────────────────────

  allowNumbersOnly(event: KeyboardEvent): void {
    if (!/[\d+]/.test(event.key)) {
      event.preventDefault();
    }
  }

  phoneNumberValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      return /^\d+$/.test(control.value) ? null : { phoneNumber: true };
    };
  }

  // ─── Submit ─────────────────────────────────────────────────────────────────

  submit(): void {
    if (this.form.invalid) return;
    this.ob.business.set(this.form.value as any);
    this.completed.emit();
  }
}