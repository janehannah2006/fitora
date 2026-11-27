import { useCallback, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';

const FITORA_COORDS = { lat: 13.085, lng: 80.2101 };
const MAPS_API_KEY =
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY ||
  (typeof process !== 'undefined' ? process.env?.GOOGLE_MAPS_API_KEY : '') ||
  '';

function FitoraMapContent() {
  const status = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleClose = useCallback(() => setInfoOpen(false), []);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#141414] p-6 text-center space-y-3">
        <MapPin className="w-8 h-8 text-[#FF7626]" />
        <p className="text-sm font-semibold text-white">FITORA Anna Nagar East</p>
        <p className="text-xs text-[#B5B5B5] max-w-xs">
          Plot 42, 2nd Avenue, Anna Nagar East, Chennai 600102
        </p>
        <a
          href="https://www.google.com/maps/search/?api=1&query=13.0850,80.2101"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF7626] text-[#101010] text-xs font-semibold hover:bg-[#FF9A45]"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Open in Google Maps</span>
        </a>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={FITORA_COORDS}
      defaultZoom={15}
      gestureHandling="greedy"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="w-full h-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={FITORA_COORDS}
        title="FITORA – Fitness Club, Anna Nagar East"
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#FF7626" borderColor="#101010" glyphColor="#101010" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={handleClose} maxWidth={240}>
          <div className="text-[#101010] p-1 space-y-1">
            <p className="font-bold text-sm">FITORA – Fitness Club</p>
            <p className="text-xs text-neutral-700">
              Plot 42, 2nd Avenue, Anna Nagar East, Chennai 600102
            </p>
            <p className="text-[11px] font-medium text-[#d9580d]">
              Open Today · 05:30 AM – 10:30 PM
            </p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

interface ClubLocationMapProps {
  heightClass?: string;
}

export function ClubLocationMap({ heightClass = 'h-[340px]' }: ClubLocationMapProps) {
  return (
    <div className="rounded-2xl border border-[#343434] bg-[#222222] overflow-hidden">
      <div className="p-4 sm:p-5 border-b border-[#343434] flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-[#FF9A45] font-medium">Live Club Location</p>
          <p className="text-sm font-semibold text-white">
            Plot 42, 2nd Avenue, Anna Nagar East, Chennai
          </p>
        </div>
        <a
          href="https://www.google.com/maps/search/?api=1&query=13.0850,80.2101"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#343434] bg-[#191919] text-xs font-semibold text-white hover:border-[#FF7626] transition-colors whitespace-nowrap"
        >
          <span>Get Directions</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#FF7626]" />
        </a>
      </div>

      <div className={`w-full ${heightClass} relative bg-[#141414]`}>
        {MAPS_API_KEY ? (
          <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']} language="en" region="IN">
            <FitoraMapContent />
          </APIProvider>
        ) : (
          <iframe
            title="FITORA Fitness Club Anna Nagar East Map"
            src="https://maps.google.com/maps?q=Anna+Nagar+East,Chennai,Tamil+Nadu+600102&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        )}
      </div>
    </div>
  );
}
