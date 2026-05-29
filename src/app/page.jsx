import Navbar from '@/components/navbar/navbar';
import Hero from '@/components/hero/hero';
import TrustedBy from '@/components/trusted-by/trusted-by';
import Solutions from '@/components/solutions/solutions';
import CloudBanking from '@/components/cloud-banking/cloud-banking';
import Features from '@/components/features/features';
import CTABanner from '@/components/cta-banner/cta-banner';
import Marquee from '@/components/marquee/marquee';
import DigitalBanking from '@/components/digital-banking/digital-banking';
import Blog from '@/components/blog/blog';
import CaseStudies from '@/components/case-studies/case-studies';
import Footer from '@/components/footer/footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Solutions />
        <CloudBanking />
        <Features />
        <CTABanner watermark="CB7" companyName="CB7" />
        <Marquee />
        <DigitalBanking />
        <Blog />
        <CaseStudies />
        <CTABanner watermark="" companyName="CB7" flat />
      </main>
      <Footer />
    </>
  );
}
