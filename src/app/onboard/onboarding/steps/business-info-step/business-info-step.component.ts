import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Validators, FormBuilder, ValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';
import { OnboardingService } from '../../onboarding.service';
import { countriesData } from '../../../core/country-data';
import { Country } from '../../../domain/country-data.model';

@Component({
  selector: 'app-business-info-step',
  templateUrl: './business-info-step.component.html',
  styleUrl: './business-info-step.component.scss'
})
export class BusinessInfoStepComponent  {
  @Output() completed = new EventEmitter<void>();
 defaultImage = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr3jhpAFYpzxx39DRuXIYxNPXc0zI5F6IiMQ&s';

  countries: Country[] = countriesData;
  states: any[] = [];
  cities: any[] = [];
  

  industries: any[] = [
    { id: 1, name: 'Retail' },
    { id: 2, name: 'Food & Beverage' },
    { id: 3, name: 'Pharmacy & Health' },
    { id: 4, name: 'Hospitality' },
    { id: 5, name: 'Beauty & Personal Care' },
    { id: 6, name: 'Automotive' },
    { id: 7, name: 'Groceries & Food Stores' },
    { id: 8, name: 'Entertainment & Events' },
    { id: 9, name: 'Health & Fitness' },
    { id: 10, name: 'Fashion' },
    { id: 11, name: 'Electronics & Gadgets' },
    { id: 12, name: 'Construction & Hardware' },
    { id: 13, name: 'Education' },
    { id: 14, name: 'Home & Garden' },
    { id: 15, name: 'Arts & Crafts' },
    { id: 16, name: 'Wholesale Distribution' },
  ];

  currencies: any[] = [
    { code: 'NGN', label: 'Naira (₦)' },
    { code: 'USD', label: 'US Dollar ($)' },
    { code: 'EUR', label: 'Euro (€)' },
    { code: 'GBP', label: 'Pound Sterling (£)' },
  ];

  languages: string[] = ['English', 'Yoruba', 'Igbo', 'Hausa', 'French'];

  timeZones: any[] = [
    { value: 'Africa/Lagos', label: 'Africa/Lagos (GMT+1)' },
    { value: 'UTC', label: 'UTC' },
    { value: 'Africa/Accra', label: 'Africa/Accra (GMT+0)' },
    { value: 'America/New_York', label: 'New York (GMT-5)' },
  ];

   form = this.fb.group({
      fullName: [''],
      username: [ ""],
      profileImage: [''],
      email: ['', [Validators.email, Validators.required]],
      phoneNumber: ['', [Validators.required,  Validators.pattern(
        /^(?:0\d{10}|\+?[1-9]\d{9,14})$/
      )]],
      address: ['', Validators.required],
      country: ['', Validators.required],
      state: ['', Validators.required],
      city: ['', Validators.required],
      postalCode: [''],
      industry: ['', Validators.required],
      companyName: ['', Validators.required],
      clientType: ['', Validators.required],
      bio: ['', Validators.required],
      currency: ['', Validators.required],
      language: ['', Validators.required],
      timeZone: ['', Validators.required],
    });

  constructor(private fb: FormBuilder, private ob: OnboardingService) {
   const business = this.ob.business();
  if (business) {
    this.form.patchValue({
      fullName: business.fullName,
      username: business.username,
      profileImage: business.profileImage,
      email: business.email,
      phoneNumber: business.phoneNumber,
      address: business.address,
      country: business.country,
      state: business.state,
      city: business.city,
      postalCode: business.postalCode,
      industry: business.industry,
      companyName: business.companyName,
      clientType: business.clientType,
      bio: business.bio,
      currency: business.currency,
      language: business.language,
      timeZone: business.timeZone,
    });
  } 
  }

  ngOnDestroy() {
  this.ob.business.set(this.form.value as any);
}

  get f() {
    return this.form.controls;
  }

  onImageUpload(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === 'string') {
        this.form.patchValue({ profileImage: result });
      }
    };
    reader.readAsDataURL(file);
  }
}

allowNumbersOnly(event: KeyboardEvent) {
  const charCode = event.key;
  // Allow only digits and '+' at the start
  if (!/[\d+]/.test(charCode)) {
    event.preventDefault();
  }
}

 phoneNumberValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    const valid = /^\d+$/.test(value); // only digits
    return valid ? null : { phoneNumber: true };
  };
}

  submit() {
    if (this.form.invalid) return;
    this.ob.business.set(this.form.value as any);
    this.completed.emit();
  }

onCountrySelect(selectedCountry: Country) {
  if (selectedCountry && selectedCountry.states) {
    this.states = selectedCountry.states;
    this.cities = [];
    // Reset state & city form controls
    this.form.patchValue({
      state: '',
      city: ''
    });
  } else {
    this.states = [];
    this.cities = [];
    this.form.patchValue({
      state: '',
      city: ''
    });
  }
}

onStateSelect(selectedState: any) {
  if (selectedState && selectedState.cities) {
    this.cities = selectedState.cities;
    // Reset city form control
    this.form.patchValue({
      city: ''
    });
  } else {
    this.cities = [];
    this.form.patchValue({
      city: ''
    });
  }
}

onCitySelect(selectedCity: any) {
  console.log('Selected city:', selectedCity);
}

}
