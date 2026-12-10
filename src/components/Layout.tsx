import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  quotaExceeded: boolean;
}

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'CM GLOBAL REALTORS LTD | From Vision to Value',
    description:
      'CM GLOBAL REALTORS LTD — Your Trusted Partner in Real Estate, Property Management and Development in Ibusa, Delta State, Nigeria.',
  },
  '/about': {
    title: 'About Us | CM GLOBAL REALTORS LTD',
    description:
      'Learn about CM GLOBAL REALTORS LTD, our mission, core values, and structured approach to real estate, property management, surveying, and development.',
  },
  '/services-contact': {
    title: 'Services & Contact | CM GLOBAL REALTORS LTD',
    description:
      'Explore all nine real estate, surveying, property management, and development services from CM GLOBAL REALTORS LTD and contact our Ibusa, Delta State office.',
  },
};

export function Layout({ children, quotaExceeded }: LayoutProps) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? ROUTE_META['/'];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
