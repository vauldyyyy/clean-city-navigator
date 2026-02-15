import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { bins } from '@/lib/mockData';

const statusColors: Record<string, string> = {
  pending: '#ef4444',
  'in-progress': '#f59e0b',
  cleared: '#10b981',
  missed: '#ef4444',
};

interface MapViewProps {
  height?: string;
  showOnly?: string[];
}

const MapView = ({ height = '400px', showOnly }: MapViewProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current).setView([15.45, 73.83], 11);
    mapInstance.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    const filteredBins = showOnly ? bins.filter(b => showOnly.includes(b.id)) : bins;

    filteredBins.forEach(bin => {
      const color = statusColors[bin.status];
      const marker = L.circleMarker([bin.lat, bin.lng], {
        radius: 10,
        fillColor: color,
        color: color,
        weight: 2,
        opacity: 1,
        fillOpacity: 0.7,
      }).addTo(map);

      marker.bindPopup(`
        <div style="font-family:Inter,sans-serif;min-width:150px">
          <strong style="font-size:13px">${bin.id} — ${bin.areaName}</strong><br/>
          <span style="font-size:12px;color:#666">Fill: ${bin.fillLevel}%</span><br/>
          <span style="font-size:12px;color:${color};font-weight:600;text-transform:capitalize">${bin.status}</span>
        </div>
      `);
    });

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, [showOnly]);

  return <div ref={mapRef} style={{ height, width: '100%' }} className="rounded-xl overflow-hidden border border-border" />;
};

export default MapView;
