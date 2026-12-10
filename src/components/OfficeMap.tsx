import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map,
  Pin,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, RefreshCw } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

const GOOGLE_MAPS_EXTERNAL_URL =
  'https://www.google.com/maps/search/?api=1&query=Ibrahim+Kefas+Junction+Umueze+Ibusa+Delta+State+Nigeria';

interface ResolvedPlace {
  location: google.maps.LatLngLiteral;
  displayName: string;
  formattedAddress: string;
}

function useAdvancedMarkerRef() {
  const [marker, setMarker] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);

  const refCallback = useCallback(
    (m: google.maps.marker.AdvancedMarkerElement | null) => {
      setMarker(m);
    },
    []
  );

  return [refCallback, marker] as const;
}

function OfficeMapInner() {
  const placesLib = useMapsLibrary('places');
  const apiStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const [retryCounter, setRetryCounter] = useState(0);

  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.AUTH_FAILURE ||
      apiStatus === APILoadingStatus.FAILED
    ) {
      setIsLoading(false);
      setError('Unable to initialize the interactive map right now.');
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  }, [apiStatus]);

  useEffect(() => {
    if (!placesLib) return;

    const requestKey = `ibusa-office:${retryCounter}`;
    if (lastFetchedKeyRef.current === requestKey) return;
    lastFetchedKeyRef.current = requestKey;

    let cancelled = false;
    setIsLoading(true);
    setError(null);

    const resolveOfficeLocation = async () => {
      try {
        const primaryResponse = await placesLib.Place.searchByText({
          textQuery: 'Ibrahim Kefas Junction, Umueze, Ibusa, Delta State, Nigeria',
          fields: ['location', 'displayName', 'formattedAddress'],
          language: 'en',
          region: 'ng',
          maxResultCount: 1,
        });

        let match = primaryResponse.places?.[0];

        if (!match?.location) {
          const fallbackResponse = await placesLib.Place.searchByText({
            textQuery: 'Ibusa, Delta State, Nigeria',
            fields: ['location', 'displayName', 'formattedAddress'],
            language: 'en',
            region: 'ng',
            maxResultCount: 1,
          });
          match = fallbackResponse.places?.[0];
        }

        if (cancelled) return;

        if (match?.location) {
          setResolvedPlace({
            location: {
              lat: match.location.lat(),
              lng: match.location.lng(),
            },
            displayName: COMPANY_INFO.name,
            formattedAddress: COMPANY_INFO.address,
          });
        } else {
          setError('Office location pin could not be resolved automatically.');
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const message = err instanceof Error ? err.message : String(err);
        if (
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('OVER_QUERY_LIMIT') ||
          message.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setError('Unable to load the interactive map right now.');
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void resolveOfficeLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib, retryCounter]);

  if (isLoading) {
    return (
      <div className="h-[380px] sm:h-[440px] w-full bg-slate-100 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#0B1F3A] border-t-transparent animate-spin mb-3" />
        <p className="text-sm font-medium text-[#0B1F3A]">
          Loading interactive office map...
        </p>
        <p className="text-xs text-slate-500 mt-1">{COMPANY_INFO.shortLocation}</p>
      </div>
    );
  }

  if (error || !resolvedPlace) {
    return (
      <div className="h-[380px] sm:h-[440px] w-full bg-slate-50 flex flex-col items-center justify-center p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#0B1F3A]/10 text-[#0B1F3A] flex items-center justify-center">
          <MapPin className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="max-w-md space-y-1.5">
          <p className="font-display text-lg font-bold text-[#0B1F3A]">
            {COMPANY_INFO.name}
          </p>
          <p className="text-sm text-slate-600">{COMPANY_INFO.address}</p>
          {error && <p className="text-xs text-slate-500 pt-1">{error}</p>}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setRetryCounter((prev) => prev + 1)}
            className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1F3A] bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Retry Map</span>
          </button>
          <a
            href={GOOGLE_MAPS_EXTERNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] hover:bg-[#14532D] rounded-lg transition-colors"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[380px] sm:h-[440px] w-full relative">
      <Map
        defaultCenter={resolvedPlace.location}
        defaultZoom={15}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={resolvedPlace.location}
          onClick={() => setInfoOpen(true)}
          title={COMPANY_INFO.name}
        >
          <Pin
            background="#D97706"
            borderColor="#0B1F3A"
            glyphColor="#FFFFFF"
            scale={1.15}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)}>
            <div className="p-1 max-w-[230px] text-[#0B1F3A] space-y-1">
              <p className="font-semibold text-sm leading-snug">
                {resolvedPlace.displayName}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {resolvedPlace.formattedAddress}
              </p>
              <a
                href={GOOGLE_MAPS_EXTERNAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline pt-1"
              >
                <span>Open Directions</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </Map>
    </div>
  );
}

export function OfficeMap() {
  if (!MAPS_API_KEY) {
    return (
      <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
        <div className="h-[340px] w-full bg-slate-50 flex flex-col items-center justify-center p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#0B1F3A]/10 text-[#0B1F3A] flex items-center justify-center">
            <MapPin className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="max-w-md space-y-1.5">
            <p className="font-display text-lg font-bold text-[#0B1F3A]">
              {COMPANY_INFO.name}
            </p>
            <p className="text-sm text-slate-600">{COMPANY_INFO.address}</p>
          </div>
          <a
            href={GOOGLE_MAPS_EXTERNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#14532D] rounded-lg transition-colors"
          >
            <span>View Office on Google Maps</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
      <APIProvider
        apiKey={MAPS_API_KEY}
        libraries={['places', 'marker']}
        language="en"
        region="NG"
      >
        <OfficeMapInner />
      </APIProvider>

      <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-slate-600 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
          <span>{COMPANY_INFO.address}</span>
        </p>
        <a
          href={GOOGLE_MAPS_EXTERNAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#14532D] hover:text-[#D97706] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
