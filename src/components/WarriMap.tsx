import { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

// Broad regional view of Nigeria used strictly as initial viewport before Places API (New) centers on Warri
const REGIONAL_INITIAL_CENTER = { lat: 6.2, lng: 5.7 };

interface LatLngPoint {
  lat: number;
  lng: number;
}

interface ResolvedLocation {
  position: LatLngPoint;
  title: string;
  formattedAddress: string;
}

function WarriLocationMarker({
  onQuotaExceeded,
}: {
  onQuotaExceeded: () => void;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [resolvedLocation, setResolvedLocation] = useState<ResolvedLocation | null>(null);

  useEffect(() => {
    if (!placesLib || !map) return;

    let cancelled = false;

    const locateWarri = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: SITE_CONFIG.business.mapQuery,
          fields: ['location', 'displayName', 'formattedAddress'],
          region: 'NG',
        });

        const match = places?.[0];
        if (!cancelled && match?.location) {
          const coords: LatLngPoint = {
            lat: match.location.lat(),
            lng: match.location.lng(),
          };
          setResolvedLocation({
            position: coords,
            title: SITE_CONFIG.business.name,
            formattedAddress: match.formattedAddress || SITE_CONFIG.business.address,
          });
          map.setCenter(coords);
          map.setZoom(13);
        }
      } catch (err) {
        const errorMessage = String(err);
        if (
          errorMessage.includes('RESOURCE_EXHAUSTED') ||
          errorMessage.includes('OVER_QUERY_LIMIT') ||
          errorMessage.includes('429')
        ) {
          onQuotaExceeded();
        }
      }
    };

    locateWarri();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map, onQuotaExceeded]);

  if (!resolvedLocation) {
    return null;
  }

  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    resolvedLocation.formattedAddress,
  )}`;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={resolvedLocation.position}
        title={`${SITE_CONFIG.business.name} — ${resolvedLocation.formattedAddress}`}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#F5A623" borderColor="#0B1F3A" glyphColor="#0B1F3A" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-slate-800">
            <p className="font-display text-sm font-bold text-[#0B1F3A]">
              {SITE_CONFIG.business.name}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">{resolvedLocation.formattedAddress}</p>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#C27803] hover:underline"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface WarriMapProps {
  quotaExceeded: boolean;
  onQuotaExceeded: () => void;
}

export function WarriMap({ quotaExceeded, onQuotaExceeded }: WarriMapProps) {
  const googleMapsSearchHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SITE_CONFIG.business.mapQuery,
  )}`;

  if (!MAPS_API_KEY || quotaExceeded) {
    return (
      <div className="flex h-[320px] w-full flex-col items-center justify-center rounded-xl border border-slate-200 bg-[#F6F8FB] p-6 text-center sm:h-[360px]">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0B1F3A] text-[#F5A623]">
          <MapPin className="h-6 w-6" aria-hidden="true" />
        </div>
        <h4 className="mt-4 font-display text-base font-bold text-[#0B1F3A]">
          {SITE_CONFIG.business.address}
        </h4>
        <p className="mt-1.5 max-w-xs text-sm text-slate-600">
          {SITE_CONFIG.business.serviceAreaSummary}
        </p>
        <a
          href={googleMapsSearchHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132F55]"
        >
          <span>View Warri on Google Maps</span>
          <ExternalLink className="h-4 w-4 text-[#F5A623]" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
      <div className="h-[320px] w-full sm:h-[360px]">
        <APIProvider
          apiKey={MAPS_API_KEY}
          language="en"
          region="NG"
          libraries={['marker', 'places']}
        >
          <GoogleMap
            mapId="DEMO_MAP_ID"
            defaultCenter={REGIONAL_INITIAL_CENTER}
            defaultZoom={8}
            gestureHandling="cooperative"
            mapTypeControl={false}
            streetViewControl={false}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          >
            <WarriLocationMarker onQuotaExceeded={onQuotaExceeded} />
          </GoogleMap>
        </APIProvider>
      </div>
    </div>
  );
}
