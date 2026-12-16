import {LeafletMap, TileLayer} from 'leaflet';




export function initMap() {
  const map = new LeafletMap('map').setView([51.505, -0.00009], 13);
  const tileLayer = new TileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png');
  map.addLayer(tileLayer);
}
