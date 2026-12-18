import {LeafletMap, TileLayer} from 'leaflet';




export function initMap() {
  const map = new LeafletMap('map').setView([51.505, -0.09], 15);
  new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 20,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
}
