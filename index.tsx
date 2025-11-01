/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, FormEvent, useMemo, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { signUpUser, signInUser, signOutUser, getCurrentUser, createTrip, getTrips, updateTrip, deleteTrip } from './supabase';

// --- MOCK DATA (for demo purposes) ---
const MOCK_USERS = [
  { id: 1, name: 'Alex Doe', email: 'alex@demo.com', password: 'password123' }
];

const MOCK_TRIPS = [
  {
    id: 'trip-1',
    userId: 1,
    city: 'Paris, France',
    date: '2024-07-20',
    coverPhotoUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760c0337?q=80&w=800',
    location: { lat: 48.8566, lng: 2.3522 },
    categories: [
      {
        id: 'cat-1-1',
        name: 'Museums',
        places: [
          {
            id: 'place-1-1',
            name: 'The Louvre',
            location: { lat: 48.8606, lng: 2.3376 },
            image: 'https://images.unsplash.com/photo-1590130386866-50d341d24a3a?q=80&w=400',
            expenses: 22.00,
            notes: 'Saw the Mona Lisa, it was smaller than I expected but still amazing. The Egyptian antiquities section was vast and impressive.'
          },
          {
            id: 'place-1-2',
            name: 'Musée d\'Orsay',
            location: { lat: 48.8600, lng: 2.3266 },
            image: 'https://images.unsplash.com/photo-1591882413451-879a952a148a?q=80&w=400',
            expenses: 16.00,
            notes: 'Stunning collection of Impressionist art in a beautiful former railway station. The view of the Seine from the top floor is a must-see.'
          },
        ]
      },
      {
        id: 'cat-1-2',
        name: 'Sightseeing',
        places: [
          {
            id: 'place-1-3',
            name: 'Eiffel Tower',
            location: { lat: 48.8584, lng: 2.2945 },
            image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?q=80&w=400',
            expenses: 30.50,
            notes: 'Went to the top for a stunning view of the city at sunset. The light show at night was magical.'
          }
        ]
      }
    ]
  },
    {
    id: 'trip-2',
    userId: 1,
    city: 'Kyoto, Japan',
    date: '2023-11-05',
    coverPhotoUrl: 'https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=800',
    location: { lat: 35.0116, lng: 135.7681 },
    categories: [
      {
        id: 'cat-2-1',
        name: 'Temples & Shrines',
        places: [
          {
            id: 'place-2-1',
            name: 'Kinkaku-ji (Golden Pavilion)',
            location: { lat: 35.0394, lng: 135.7292 },
            image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=400',
            expenses: 5.00,
            notes: 'The reflection of the golden temple in the pond is picture-perfect. Very serene atmosphere despite the crowds.'
          },
        ]
      },
      {
        id: 'cat-2-2',
        name: 'Food & Drink',
        places: [
          {
            id: 'place-2-2',
            name: 'Nishiki Market',
            location: { lat: 35.0048, lng: 135.7685 },
            image: 'https://images.unsplash.com/photo-1583622495338-7956e1358054?q=80&w=400',
            expenses: 45.00,
            notes: 'A foodie paradise! Tried so many different things, from takoyaki to matcha ice cream. The energy is incredible.'
          }
        ]
      }
    ]
  },
];

// Declare Leaflet global
declare const L: any;

// --- ICONS ---
const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
);
const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
);
const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
);
const DollarSignIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="1" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
);
const ChevronLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
);
const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
);
const ChevronsLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/></svg>
);
const ChevronsRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/></svg>
);
const HomeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
);
const PlusCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="16"/><line x1="8" x2="16" y1="12" y2="12"/></svg>
);
const BarChartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>
);
const SettingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
);
const FileTextIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
);
const EditIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
);
const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
);
const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
);
const PlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="5" y2="19"></line><line x1="5" x2="19" y1="12" y2="12"></line></svg>
);


// --- PAGES & COMPONENTS ---

const HomePage = ({ user, trips, onNavigate, onSelectTrip }) => {
  
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };
  
  const calculateTotalExpenses = (trip) => {
      return trip.categories.reduce((total, category) => {
          return total + category.places.reduce((catTotal, place) => catTotal + (place.expenses || 0), 0);
      }, 0);
  };

  return (
    <div className="page-container home-page">
      <header className="home-header">
        <div className="home-header-content">
          <h1>Welcome back, {user?.name || 'Traveler'}!</h1>
          <p>Ready to capture your next adventure?</p>
        </div>
      </header>

      <main className="home-content">
        <div className="home-actions">
            <h2>Your Trips</h2>
            <button className="btn btn-primary" onClick={() => onNavigate('new')}>
                <PlusCircleIcon /> Add New Trip
            </button>
        </div>
        {trips.length === 0 ? (
          <div className="no-entries-card">
            <div className="no-entries-icon-wrapper">
              <MapPinIcon />
            </div>
            <h3>No trips yet</h3>
            <p>Start your journal by creating your first trip entry!</p>
          </div>
        ) : (
           <div className="trip-grid">
                {trips.map(trip => (
                    <div key={trip.id} className="trip-card-home" onClick={() => onSelectTrip(trip.id)}>
                        <div className="trip-card-image">
                            <img src={trip.coverPhotoUrl} alt={trip.city} />
                            <div className="trip-card-overlay"></div>
                            <div className="trip-card-info">
                                <h3>{trip.city}</h3>
                                <p>{formatDate(trip.date)}</p>
                            </div>
                            <div className="trip-card-expenses">
                                <DollarSignIcon />
                                <span>${calculateTotalExpenses(trip).toFixed(0)}</span>
                            </div>
                        </div>
                    </div>
                ))}
           </div>
        )}
      </main>
    </div>
  );
};


const TripDetailPage = ({ trip, onBack, onEdit }) => {
    const mapRef = useRef(null);

    useEffect(() => {
        if (typeof L !== 'undefined' && trip && !mapRef.current) {
            const map = L.map('detail-map-container').setView([trip.location.lat, trip.location.lng], 12);
            mapRef.current = map;

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(map);

            const pinSvg = `<svg viewBox="0 0 32 49" xmlns="http://www.w3.org/2000/svg"><path d="M16 0C7.163 0 0 7.163 0 16c0 8.837 16 33 16 33s16-24.163 16-33C32 7.163 24.837 0 16 0Zm0 24a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z"/></svg>`;

            const createIcon = (type, isPulsing = false) => {
                const pulseClass = isPulsing ? 'marker-pulse' : '';
                return L.divIcon({
                    html: `<div class="map-pin ${type}-pin ${pulseClass}">${pinSvg}</div>`,
                    className: 'custom-leaflet-icon',
                    iconSize: [28, 41],
                    iconAnchor: [14, 41],
                    popupAnchor: [0, -42]
                });
            };
            
            // Add main city marker
            L.marker([trip.location.lat, trip.location.lng], { icon: createIcon('city', true) }).addTo(map)
                .bindPopup(`<b>${trip.city}</b>`);

            const places = trip.categories.flatMap(c => c.places);
            places.forEach(place => {
                if (place.location && place.location.lat !== null) {
                    L.marker([place.location.lat, place.location.lng], { icon: createIcon('place') }).addTo(map)
                        .bindPopup(`<b>${place.name}</b>`);
                }
            });

            if (places.length > 0) {
                const allPoints = [trip.location, ...places.map(p => p.location)];
                const validPoints = allPoints.filter(p => p && p.lat !== null).map(p => [p.lat, p.lng]);
                if (validPoints.length > 0) {
                    const bounds = L.latLngBounds(validPoints);
                     if (bounds.isValid()) {
                        map.fitBounds(bounds, { padding: [50, 50] });
                    }
                }
            }
        }

        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, [trip]);

    if (!trip) return <div>Loading trip...</div>;
    
    const totalExpenses = trip.categories.reduce((total, category) => 
        total + category.places.reduce((catTotal, place) => catTotal + (place.expenses || 0), 0), 0);

    return (
        <div className="page-container detail-page">
            <div className="detail-header">
                <button onClick={onBack} className="back-btn"><ChevronLeftIcon/> Back</button>
                <img src={trip.coverPhotoUrl} alt={trip.city} className="detail-cover-image"/>
                <div className="detail-header-overlay"></div>
            </div>
            
            <main className="detail-content">
                <div className="detail-info-header">
                    <h1>{trip.city}</h1>
                    <p>{new Date(trip.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>

                 <div className="detail-action-bar">
                    <div className="detail-summary-items">
                        <div className="detail-summary-item">
                            <MapPinIcon/>
                            <span>{trip.location.lat.toFixed(4)}, {trip.location.lng.toFixed(4)}</span>
                        </div>
                        <div className="detail-summary-item">
                            <DollarSignIcon/>
                            <span>${totalExpenses.toFixed(2)} total expenses</span>
                        </div>
                    </div>
                     <button className="btn-edit-trip btn" onClick={() => onEdit(trip.id)}>
                        <EditIcon/> Edit Trip
                    </button>
                </div>
                
                <div className="detail-main-content">
                    <div className="detail-map-card">
                        <h2>Places Map</h2>
                        <div id="detail-map-container" className="detail-map"></div>
                    </div>

                    <div className="itinerary-section">
                        <h2>Itinerary</h2>
                        {trip.categories.map(category => (
                            <div key={category.id} className="category-group">
                                <h3>{category.name}</h3>
                                <div className="places-grid">
                                    {category.places.map(place => (
                                        <div key={place.id} className="place-card">
                                            <div className="place-card-image">
                                                {place.image && <img src={place.image} alt={place.name}/>}
                                            </div>
                                            <div className="place-card-content">
                                                <h4>{place.name}</h4>
                                                {place.expenses > 0 && (
                                                    <div className="place-expense">
                                                        ${parseFloat(place.expenses).toFixed(2)}
                                                    </div>
                                                )}
                                                <p>{place.notes}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

const TripFormPage = ({ trip: initialTrip = null, onSave, onBack, onDelete }) => {
    const BLANK_TRIP = {
        city: '', date: new Date().toISOString().split('T')[0], coverPhotoUrl: '',
        location: { lat: 51.505, lng: -0.09 }, categories: []
    };
    
    const [trip, setTrip] = useState(() => {
        const initial = initialTrip ? JSON.parse(JSON.stringify(initialTrip)) : BLANK_TRIP;
        // Convert all expenses to strings for consistent input handling
        if (initial.categories) {
            initial.categories.forEach(cat => {
                if(cat.places) {
                    cat.places.forEach(p => {
                        p.expenses = p.expenses?.toString() ?? '';
                    });
                }
            });
        }
        return initial;
    });

    const [pinningTarget, setPinningTarget] = useState<string | null>(null);
    const mapRef = useRef(null);
    const markersRef = useRef({});
    
    // Effect for map initialization
    useEffect(() => {
        if (typeof L !== 'undefined' && !mapRef.current) {
            const map = L.map('form-map-container').setView(
                [trip.location.lat, trip.location.lng],
                initialTrip ? 10 : 2
            );
            mapRef.current = map;

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(map);
        }
    }, []);

    // Effect for handling map clicks when in "pinning mode"
    useEffect(() => {
        const map = mapRef.current;
        if (!map) return;

        const container = map.getContainer();
        if (pinningTarget) {
            container.classList.add('is-pinning');
        } else {
            container.classList.remove('is-pinning');
        }

        const handleMapClick = (e) => {
            if (!pinningTarget) return;

            const { lat, lng } = e.latlng;
            setTrip(prev => {
                const newTrip = JSON.parse(JSON.stringify(prev));

                // For new trips, center the map on the first place added.
                const isNewTrip = !initialTrip;
                const noPlacesPinnedYet = !prev.categories.some(c => c.places.some(p => p.location.lat !== null));
                
                if (isNewTrip && noPlacesPinnedYet) {
                    newTrip.location = { lat, lng };
                    if (mapRef.current) {
                        mapRef.current.setView([lat, lng], 10);
                    }
                }

                for (const category of newTrip.categories) {
                    const place = category.places.find(p => p.id === pinningTarget);
                    if (place) {
                        place.location = { lat, lng };
                        break;
                    }
                }
                return newTrip;
            });
            setPinningTarget(null);
        };

        map.on('click', handleMapClick);

        return () => {
            map.off('click', handleMapClick);
             if (container) {
                container.classList.remove('is-pinning');
            }
        };
    }, [pinningTarget, initialTrip]);

    // Effect for synchronizing draggable markers with the trip state
    useEffect(() => {
        const map = mapRef.current;
        if (!map) return;

        const createIcon = (type) => {
            const pinSvg = `<svg viewBox="0 0 32 49" xmlns="http://www.w3.org/2000/svg"><path d="M16 0C7.163 0 0 7.163 0 16c0 8.837 16 33 16 33s16-24.163 16-33C32 7.163 24.837 0 16 0Zm0 24a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z"/></svg>`;
            return L.divIcon({
                html: `<div class="map-pin ${type}-pin">${pinSvg}</div>`,
                className: 'custom-leaflet-icon',
                iconSize: [28, 41],
                iconAnchor: [14, 41],
                popupAnchor: [0, -42],
                tooltipAnchor: [0, -35]
            });
        };

        const allMarkersData = new Map();
        trip.categories.forEach(cat => {
            cat.places.forEach(p => {
                if (p.location && p.location.lat !== null && p.location.lng !== null) {
                    allMarkersData.set(p.id, {
                        latlng: [p.location.lat, p.location.lng],
                        popup: `<b>${p.name || 'New Place'}</b><br/>Drag to move or use the "Set on Map" button.`,
                        icon: createIcon('place'),
                        name: p.name || 'New Place',
                    });
                }
            });
        });

        // Add or update markers
        allMarkersData.forEach((data, id) => {
            const labelText = data.name;
            const labelClass = 'place-marker-label';

            if (markersRef.current[id]) {
                const marker = markersRef.current[id];
                if (!marker._dragging) marker.setLatLng(data.latlng);
                marker.getPopup()?.setContent(data.popup);

                const tooltip = marker.getTooltip();
                if (labelText) {
                    if (tooltip) {
                        if (tooltip.getContent() !== labelText) {
                            tooltip.setContent(labelText);
                        }
                    } else {
                        marker.bindTooltip(labelText, { permanent: true, direction: 'top', className: labelClass }).openTooltip();
                    }
                } else if (tooltip) {
                    marker.unbindTooltip();
                }

            } else {
                const marker = L.marker(data.latlng, { draggable: true, icon: data.icon }).addTo(map).bindPopup(data.popup);
                
                marker.on('dragstart', e => {
                    e.target._icon.classList.add('marker-active');
                });

                marker.on('dragend', e => {
                    e.target._icon.classList.remove('marker-active');
                    const { lat, lng } = e.target.getLatLng();
                    setTrip(prev => {
                        const newTrip = JSON.parse(JSON.stringify(prev));
                        for (const cat of newTrip.categories) {
                            const place = cat.places.find(p => p.id === id);
                            if (place) { place.location = { lat, lng }; break; }
                        }
                        return newTrip;
                    });
                });
                if (labelText) {
                    marker.bindTooltip(labelText, { permanent: true, direction: 'top', className: labelClass }).openTooltip();
                }
                markersRef.current[id] = marker;
            }
        });

        // Remove old markers
        Object.keys(markersRef.current).forEach(id => {
            if (!allMarkersData.has(id)) {
                markersRef.current[id].remove();
                delete markersRef.current[id];
            }
        });

    }, [trip]);


    const handleFieldChange = (field, value) => setTrip(prev => ({ ...prev, [field]: value }));
    const handleCategoryChange = (index, value) => setTrip(prev => {
        const newTrip = JSON.parse(JSON.stringify(prev));
        newTrip.categories[index].name = value;
        return newTrip;
    });
    const handlePlaceChange = (catIndex, placeIndex, field, value) => setTrip(prev => {
        const newTrip = JSON.parse(JSON.stringify(prev));
        if (field === 'expenses') {
             const sanitizedValue = value.replace(/[^0-9.]/g, '').replace(/(\..*?)\..*/g, '$1');
             newTrip.categories[catIndex].places[placeIndex][field] = sanitizedValue;
        } else {
            newTrip.categories[catIndex].places[placeIndex][field] = value;
        }
        return newTrip;
    });

    const handleFileUpload = (file, callback) => {
        if (!file || !file.type.startsWith('image/')) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            callback(e.target.result as string);
        };
        reader.readAsDataURL(file);
    };

    const addCategory = () => setTrip(prev => ({ ...prev, categories: [...prev.categories, { id: `cat-${Date.now()}`, name: '', places: [] }] }));
    const removeCategory = (index) => setTrip(prev => ({ ...prev, categories: prev.categories.filter((_, i) => i !== index) }));
    const addPlace = (catIndex) => {
        const newPlaceId = `place-${Date.now()}`;
        setTrip(prev => {
            const newCategories = [...prev.categories];
            const newPlace = { id: newPlaceId, name: '', location: { lat: null, lng: null }, image: '', expenses: '', notes: '' };
            newCategories[catIndex].places.push(newPlace);
            return { ...prev, categories: newCategories };
        });
        setPinningTarget(newPlaceId);
    };
    const removePlace = (catIndex, placeIndex) => setTrip(prev => {
        const newCategories = [...prev.categories];
        newCategories[catIndex].places = newCategories[catIndex].places.filter((_, i) => i !== placeIndex);
        return { ...prev, categories: newCategories };
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const tripToSave = JSON.parse(JSON.stringify(trip));
        // Convert expenses back to numbers before saving
        if (tripToSave.categories) {
            tripToSave.categories.forEach(cat => {
                if(cat.places) {
                    cat.places.forEach(p => {
                        p.expenses = parseFloat(p.expenses) || 0;
                    });
                }
            });
        }
        onSave(tripToSave);
    };

    return (
        <div className="page-container form-page">
            <header className="form-header">
                <button onClick={onBack} className="back-btn"><ChevronLeftIcon /> Back</button>
                <h1>{initialTrip ? 'Edit Trip' : 'Add New Trip'}</h1>
                <div className="form-actions">
                    {initialTrip && <button onClick={() => onDelete(trip.id)} className="btn btn-delete"><TrashIcon /> Delete</button>}
                    <button onClick={handleSubmit} className="btn btn-primary">Save Trip</button>
                </div>
            </header>
            <div className="form-page-layout">
                <div className="map-column-top">
                    <div id="form-map-container" className="form-map"></div>
                    <div className="map-instruction">
                        {pinningTarget ? 'Click on the map to set location' : 'Drag markers or use the pin icon to set locations.'}
                    </div>
                </div>
                <div className="form-column-bottom">
                    <form onSubmit={handleSubmit} className="trip-form">
                        <div className="form-section">
                            <div className="form-group">
                                <label htmlFor="city">City / Destination</label>
                                <input id="city" type="text" value={trip.city} onChange={e => handleFieldChange('city', e.target.value)} required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="date">Date of Visit</label>
                                <input id="date" type="date" value={trip.date} onChange={e => handleFieldChange('date', e.target.value)} required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="cover-photo-upload">Cover Image</label>
                                <div className="image-upload-area">
                                    {trip.coverPhotoUrl && <img src={trip.coverPhotoUrl} alt="Cover preview" className="image-preview" />}
                                    <label htmlFor="cover-photo-upload" className="btn btn-secondary">Upload Image</label>
                                    <input id="cover-photo-upload" type="file" accept="image/*" onChange={e => handleFileUpload(e.target.files[0], (dataUrl) => handleFieldChange('coverPhotoUrl', dataUrl))} />
                                </div>
                            </div>
                        </div>

                        <div className="form-section">
                            <h2>Itinerary Categories</h2>
                            {trip.categories.map((cat, catIndex) => (
                                <div key={cat.id} className="category-form-group">
                                    <div className="category-form-header">
                                        <input type="text" value={cat.name} onChange={e => handleCategoryChange(catIndex, e.target.value)} placeholder="Category Name (e.g., Museums)" required />
                                        <button type="button" onClick={() => removeCategory(catIndex)} className="btn-remove"><TrashIcon /></button>
                                    </div>
                                    <div className="places-form-list">
                                        {cat.places.map((place, placeIndex) => (
                                            <div key={place.id} className="place-form-card">
                                                <input type="text" value={place.name} onChange={e => handlePlaceChange(catIndex, placeIndex, 'name', e.target.value)} placeholder="Place Name (e.g., The Louvre)" required />
                                                <div className="location-picker">
                                                    {place.location.lat != null ? (
                                                        <p>{place.location.lat.toFixed(4)}, {place.location.lng.toFixed(4)}</p>
                                                    ) : (
                                                        <p className="location-not-set">Set location on map</p>
                                                    )}
                                                    <button type="button" className="btn-set-location" onClick={() => setPinningTarget(place.id)} aria-label={`Set ${place.name} location on map`}>
                                                        <MapPinIcon />
                                                    </button>
                                                </div>
                                                <div className="image-upload-area">
                                                    {place.image && <img src={place.image} alt="Place preview" className="image-preview small" />}
                                                    <label htmlFor={`place-image-${place.id}`} className="btn btn-secondary btn-small">Upload</label>
                                                    <input id={`place-image-${place.id}`} type="file" accept="image/*" onChange={e => handleFileUpload(e.target.files[0], (dataUrl) => handlePlaceChange(catIndex, placeIndex, 'image', dataUrl))} />
                                                </div>
                                                <div className="input-with-icon">
                                                    <DollarSignIcon />
                                                    <input type="text" inputMode="decimal" value={place.expenses} onChange={e => handlePlaceChange(catIndex, placeIndex, 'expenses', e.target.value)} placeholder="Expenses" />
                                                </div>
                                                <textarea value={place.notes} onChange={e => handlePlaceChange(catIndex, placeIndex, 'notes', e.target.value)} placeholder="Notes & Memories..."></textarea>
                                                <button type="button" onClick={() => removePlace(catIndex, placeIndex)} className="btn-remove-place"><TrashIcon /> Remove Place</button>
                                            </div>
                                        ))}
                                        <button type="button" onClick={() => addPlace(catIndex)} className="btn-add"><PlusIcon /> Add Place</button>
                                    </div>
                                </div>
                            ))}
                            <button type="button" onClick={addCategory} className="btn-add-category"><PlusIcon /> Add Category</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

const AnalyticsPage = ({ trips }) => {
    const expensesByCategory = useMemo(() => {
        const categoryMap = new Map();
        trips.forEach(trip => {
            trip.categories.forEach(category => {
                const categoryTotal = category.places.reduce((sum, place) => sum + (place.expenses || 0), 0);
                if (categoryMap.has(category.name)) {
                    categoryMap.set(category.name, categoryMap.get(category.name) + categoryTotal);
                } else {
                    categoryMap.set(category.name, categoryTotal);
                }
            });
        });
        return Array.from(categoryMap.entries()).sort((a, b) => b[1] - a[1]);
    }, [trips]);

    const maxExpense = Math.max(...expensesByCategory.map(cat => cat[1]), 1); // Avoid division by zero
    const totalExpenses = expensesByCategory.reduce((sum, cat) => sum + cat[1], 0);

    return (
        <div className="page-container">
            <header className="page-header">
                <h1>Analytics</h1>
            </header>
            <main className="analytics-content">
                <div className="stat-card">
                    <h3>Total Travel Expenses</h3>
                    <p>${totalExpenses.toFixed(2)}</p>
                </div>
                <div className="stat-card">
                    <h3>Total Trips</h3>
                    <p>{trips.length}</p>
                </div>

                <div className="chart-card">
                    <h3>Expenses by Category</h3>
                    {expensesByCategory.length > 0 ? (
                        <div className="chart-container">
                            {expensesByCategory.map(([name, amount]) => (
                                <div className="chart-bar-group" key={name}>
                                    <span className="chart-label">{name}</span>
                                    <div className="chart-bar" style={{ width: `${(amount / maxExpense) * 100}%` }}>
                                        <span className="chart-bar-value">${amount.toFixed(2)}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p>No expense data available.</p>
                    )}
                </div>
            </main>
        </div>
    );
};

const CalendarPage = ({ trips }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());

    const handlePrevMonth = () => setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    const handleNextMonth = () => setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    const handlePrevYear = () => setCurrentDate(prev => new Date(prev.getFullYear() - 1, prev.getMonth(), 1));
    const handleNextYear = () => setCurrentDate(prev => new Date(prev.getFullYear() + 1, prev.getMonth(), 1));
    
    const tripsByDate = useMemo(() => {
        const map = new Map();
        trips.forEach(trip => {
            const tripDate = new Date(trip.date).toDateString();
            if (!map.has(tripDate)) {
                map.set(tripDate, []);
            }
            map.get(tripDate).push(trip);
        });
        return map;
    }, [trips]);

    const calendarDays = useMemo(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const days = Array(42).fill(null);
        for (let i = 1; i <= daysInMonth; i++) {
            const date = new Date(year, month, i);
            const index = firstDayOfMonth + i - 1;
            if (index < 42) {
                days[index] = {
                    date,
                    isToday: date.toDateString() === new Date().toDateString(),
                    isSelected: date.toDateString() === selectedDate.toDateString(),
                    hasTrip: tripsByDate.has(date.toDateString()),
                };
            }
        }
        return days;
    }, [currentDate, selectedDate, tripsByDate]);

    const selectedDayTrips = tripsByDate.get(selectedDate.toDateString()) || [];

    return (
        <div className="page-container calendar-page">
            <header className="page-header"><h1>Calendar</h1></header>
            <main className="calendar-content">
                <div className="calendar-card">
                    <div className="calendar-header">
                        <div className="calendar-nav-group"><button onClick={handlePrevYear} className="calendar-nav-btn" aria-label="Previous year"><ChevronsLeftIcon /></button><button onClick={handlePrevMonth} className="calendar-nav-btn" aria-label="Previous month"><ChevronLeftIcon /></button></div>
                        <h2 className="calendar-month-title">{currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h2>
                        <div className="calendar-nav-group"><button onClick={handleNextMonth} className="calendar-nav-btn" aria-label="Next month"><ChevronRightIcon /></button><button onClick={handleNextYear} className="calendar-nav-btn" aria-label="Next year"><ChevronsRightIcon /></button></div>
                    </div>
                    <div className="calendar-weekdays">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => <div key={i}>{day}</div>)}</div>
                    <div className="calendar-grid">
                        {calendarDays.map((day, index) => (
                            day ? (<button key={day.date.toISOString()} className={`calendar-day ${day.isToday ? 'is-today' : ''} ${day.isSelected ? 'is-selected' : ''}`} onClick={() => setSelectedDate(day.date)}>
                                <span className="day-number">{day.date.getDate()}</span>
                                {day.hasTrip && <div className="entry-indicator"></div>}
                            </button>) : (<div key={`empty-${index}`} className="calendar-day is-empty"></div>)
                        ))}
                    </div>
                </div>
                <div className="calendar-summary-panel">
                    <h3>{selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</h3>
                    {selectedDayTrips.length > 0 ? (
                        <div className="summary-list">{selectedDayTrips.map(trip => (<div key={trip.id} className="summary-card"><h4>{trip.city}</h4></div>))}</div>
                    ) : ( <div className="summary-card-empty"><p>No trips recorded for this day.</p></div> )}
                </div>
            </main>
        </div>
    );
};


const SettingsPage = ({ user, onSignOut }) => {
    return (
        <div className="page-container settings-page">
            <header className="page-header"><h1>Settings</h1></header>
            <main className="settings-content">
                <div className="settings-section"><h2>Account</h2><div className="info-card">
                    <div className="info-item"><span>Name</span><strong>{user.name}</strong></div>
                    <div className="info-item"><span>Email</span><strong>{user.email}</strong></div>
                </div></div>
                <button onClick={onSignOut} className="btn btn-sign-out">Sign Out</button>
            </main>
        </div>
    );
};

// --- AUTH COMPONENTS ---
const MissingAccountModal = ({ isOpen, onClose, onSignUp }) => {
    if (!isOpen) return null;
    return (<div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
        <div className="modal-content"><p id="modal-heading" className="modal-title"><span aria-hidden="true">⚠️</span> It looks like you don’t have an account yet.</p><p className="modal-body">Would you like to create one now?</p><div className="modal-actions"><button onClick={onSignUp} className="btn btn-primary">Sign Up</button><button onClick={onClose} className="btn btn-secondary">Back to Login</button></div></div>
    </div>);
};
const LoginPage = ({ onSignUpClick, onLogin, showMissingAccountModal, onCloseModal }) => {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const handleSubmit = (e) => { e.preventDefault(); onLogin(email, password); };
  return (<div className="login-page"><header className="login-header"><div className="app-icon-container" aria-hidden="true"><MapPinIcon /></div><h1>Welcome Back</h1><p>Continue your travel journey</p></header><main className="login-card"><form onSubmit={handleSubmit}><div className="form-group"><label htmlFor="email">Email</label><div className="input-wrapper"><MailIcon /><input id="email" type="email" className="form-input" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required/></div></div><div className="form-group"><label htmlFor="password">Password</label><div className="input-wrapper"><LockIcon /><input id="password" type="password" className="form-input" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required/></div></div><button type="submit" className="btn btn-primary">Sign In</button></form><p className="signup-text">Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); onSignUpClick(); }}>Sign up</a></p></main><MissingAccountModal isOpen={showMissingAccountModal} onClose={onCloseModal} onSignUp={onSignUpClick}/></div>);
};
const SignUpPage = ({ onSignInClick, onSignUp }) => {
    const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [confirmPassword, setConfirmPassword] = useState('');
    const handleSubmit = (e) => { e.preventDefault(); if (password !== confirmPassword) { alert("Passwords don't match!"); return; } onSignUp(name, email, password);};
    return (<div className="login-page"><header className="login-header"><div className="app-icon-container" aria-hidden="true"><MapPinIcon /></div><h1>Create Account</h1><p>Start your travel journey with us</p></header><main className="login-card"><form onSubmit={handleSubmit}><div className="form-group"><label htmlFor="fullName">Full Name</label><div className="input-wrapper"><UserIcon /><input id="fullName" type="text" className="form-input" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} required/></div></div><div className="form-group"><label htmlFor="signup-email">Email</label><div className="input-wrapper"><MailIcon /><input id="signup-email" type="email" className="form-input" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required/></div></div><div className="form-group"><label htmlFor="signup-password">Password</label><div className="input-wrapper"><LockIcon /><input id="signup-password" type="password" className="form-input" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6}/></div></div><div className="form-group"><label htmlFor="confirm-password">Confirm Password</label><div className="input-wrapper"><LockIcon /><input id="confirm-password" type="password" className="form-input" placeholder="Confirm your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required/></div></div><button type="submit" className="btn btn-primary">Sign Up</button></form><p className="signup-text">Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); onSignInClick(); }}>Sign in</a></p></main></div>);
};


const BottomNavBar = ({ activeView, onNavigate }) => {
    const navItems = [
        { id: 'home', icon: <HomeIcon />, label: 'Home' },
        { id: 'new', icon: <PlusCircleIcon />, label: 'New' },
        { id: 'calendar', icon: <CalendarIcon />, label: 'Calendar' },
        { id: 'analytics', icon: <BarChartIcon />, label: 'Analytics' },
        { id: 'settings', icon: <SettingsIcon />, label: 'Settings' }
    ];
    return (
        <nav className="bottom-nav">
            {navItems.map(item => (
                <button key={item.id} className={`nav-item ${activeView === item.id ? 'active' : ''}`} onClick={() => onNavigate(item.id)} aria-label={item.label} aria-current={activeView === item.id ? 'page' : undefined}>
                    <div className="nav-item-icon">{item.icon}</div>
                    <span className="nav-item-label">{item.label}</span>
                </button>
            ))}
        </nav>
    );
};


const App = () => {
  // Fix: Explicitly type the view state to allow for an optional tripId.
  const [view, setView] = useState<{ page: string; tripId?: string }>({ page: 'login' });
  const [users, setUsers] = useState(MOCK_USERS);
  const [trips, setTrips] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showMissingAccountModal, setShowMissingAccountModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is already logged in on mount
  useEffect(() => {
    const checkUser = async () => {
      const { user, error } = await getCurrentUser();
      if (user) {
        setCurrentUser({
          id: user.id,
          email: user.email,
          name: user.user_metadata?.name || 'Traveler'
        });
        // Load user's trips
        const { trips: userTrips, error: tripsError } = await getTrips(user.id);
        if (!tripsError) {
          setTrips(userTrips);
        }
        setView({ page: 'home' });
      }
      setIsLoading(false);
    };
    checkUser();
  }, []);

  const handleLogin = async (email: string, password: string) => {
      const { user, error } = await signInUser(email, password);
      if (error) {
          setShowMissingAccountModal(true);
          return;
      }
      if (user) {
          setCurrentUser({
              id: user.id,
              email: user.email,
              name: user.user_metadata?.name || 'Traveler'
          });
          // Load user's trips
          const { trips: userTrips } = await getTrips(user.id);
          setTrips(userTrips);
          setView({ page: 'home' });
      }
  };

  const handleSignUp = async (name: string, email: string, password: string) => {
    const { user, error } = await signUpUser(email, password, name);
    if (error) {
      alert('Error creating account: ' + error);
      return;
    }
    if (user) {
      setCurrentUser({
        id: user.id,
        email: user.email,
        name: user.user_metadata?.name || name
      });
      // Load user's trips
      const { trips: userTrips } = await getTrips(user.id);
      setTrips(userTrips);
      setView({ page: 'home' });
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
    setCurrentUser(null);
    setTrips([]);
    setView({ page: 'login' });
  }
  
  const navigate = (page, params = {}) => setView({ page, ...params });

  const handleSaveTrip = async (tripData: any) => {
    if (!currentUser) return;

    if (tripData.id) {
      // Update existing trip
      const { trip, error } = await updateTrip(tripData.id, tripData);
      if (!error && trip) {
        setTrips(prevTrips => prevTrips.map(t => t.id === trip.id ? trip : t));
      } else {
        alert('Error updating trip: ' + error);
      }
    } else {
      // Create new trip
      const { trip, error } = await createTrip(currentUser.id, tripData);
      if (!error && trip) {
        setTrips(prevTrips => [...prevTrips, trip]);
      } else {
        alert('Error creating trip: ' + error);
      }
    }
    navigate('home');
  };

  const handleDeleteTrip = async (tripId: string) => {
    if (window.confirm('Are you sure you want to delete this trip? This action cannot be undone.')) {
        const { error } = await deleteTrip(tripId);
        if (!error) {
            setTrips(prevTrips => prevTrips.filter(t => t.id !== tripId));
            navigate('home');
        } else {
            alert('Error deleting trip: ' + error);
        }
    }
  };

  const renderMainView = () => {
    const userTrips = currentUser ? trips.filter(trip => trip.user_id === currentUser.id) : [];

    let currentPage;
    switch(view.page) {
        case 'home':
            currentPage = <HomePage user={currentUser} trips={userTrips} onNavigate={navigate} onSelectTrip={(tripId) => navigate('tripDetail', { tripId })} />;
            break;
        case 'tripDetail':
            const trip = trips.find(t => t.id === view.tripId);
            currentPage = <TripDetailPage trip={trip} onBack={() => navigate('home')} onEdit={(tripId) => navigate('editTrip', { tripId })} />;
            break;
        case 'new':
            currentPage = <TripFormPage onSave={handleSaveTrip} onBack={() => navigate('home')} onDelete={handleDeleteTrip} />;
            break;
        case 'editTrip':
            const tripToEdit = trips.find(t => t.id === view.tripId);
            currentPage = <TripFormPage trip={tripToEdit} onSave={handleSaveTrip} onBack={() => navigate('tripDetail', { tripId: view.tripId })} onDelete={handleDeleteTrip} />;
             break;
        case 'calendar':
            currentPage = <CalendarPage trips={userTrips} />;
            break;
        case 'analytics':
            currentPage = <AnalyticsPage trips={userTrips} />;
            break;
        case 'settings':
            currentPage = <SettingsPage user={currentUser} onSignOut={handleSignOut} />;
            break;
        default:
            currentPage = <HomePage user={currentUser} trips={userTrips} onNavigate={navigate} onSelectTrip={(tripId) => navigate('tripDetail', { tripId })} />;
    }

    // Pages that shouldn't have a bottom nav bar
    if (['tripDetail', 'editTrip', 'new'].includes(view.page)) {
        return currentPage;
    }

    return (
        <>
            {currentPage}
            <BottomNavBar activeView={view.page} onNavigate={(page) => navigate(page)} />
        </>
    );
  };
  
  if (isLoading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <p>Loading...</p>
    </div>;
  }

  if (!currentUser) {
    if (view.page === 'signup') {
        return <SignUpPage onSignInClick={() => navigate('login')} onSignUp={handleSignUp} />;
    }
    return <LoginPage
      onSignUpClick={() => { setShowMissingAccountModal(false); navigate('signup'); }}
      onLogin={handleLogin}
      showMissingAccountModal={showMissingAccountModal}
      onCloseModal={() => setShowMissingAccountModal(false)}
    />;
  }

  return renderMainView();
};

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);