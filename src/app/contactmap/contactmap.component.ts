import { Component, OnInit } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-contactmap',
  templateUrl: './contactmap.component.html',
  styleUrls: ['./contactmap.component.css'],
  standalone: true,
})
export class ContactmapComponent implements OnInit {
  map: any;

  ngOnInit(): void {
    this.initMap();
  }

  initMap(): void {
    // Initialize the map and set the view to Abuja
    this.map = L.map('map', {
      center: [9.05785, 7.49508], // Abuja coordinates
      zoom: 20, // Higher zoom for detailed view
      scrollWheelZoom: true, // Enable scroll zoom
    });

    // Use a tile layer for streets and buildings
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 16,
      attribution: '© OpenStreetMap contributors',
    }).addTo(this.map);

    // Custom marker icon (use a pin or pointer icon)
    const customIcon = L.icon({
      iconUrl: '/assets/images/marker.png', // Path to your custom marker
      iconSize: [80, 80], // Adjust the size of the icon
      iconAnchor: [25, 50], // Position the icon correctly on the map (tip points to location)
      popupAnchor: [0, -50], // Adjust the popup to open above the marker
    });

    // Add marker with popup for the specific address
    const marker = L.marker([9.05785, 7.49508], { icon: customIcon }).addTo(
      this.map
    );
    marker
      .bindPopup(
        '<b>Suite 203, Jinifa Plaza</b><br>Central Business District, Abuja.'
      )
      .openPopup();

    // Add zoom control (position: bottom right)
    L.control
      .zoom({
        position: 'bottomright',
      })
      .addTo(this.map);

    // Add scale control to display distance reference
    L.control.scale().addTo(this.map);
  }
}
