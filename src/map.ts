import {LeafletMap, TileLayer, Marker} from 'leaflet';



const map = new LeafletMap('map').setView([51.505, -0.09], 15);
let marker: Marker | undefined
export function initMap() {
  new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 20,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
}
export function showLocation(lat:number, lng:number){
    map.setView([lat,lng], 16)
    if(marker != undefined){
        marker.setLatLng([lat,lng])
    }else{
    marker = new Marker([lat, lng]).addTo(map);
    }
}