import Head from 'next/head';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Achievements from '../components/Achievements/Achievements';
import Education from '../components/Education/Education';
import Experience from '../components/Experience/Experience';
import Projects from '../components/Projects/Projects';
import Skills from '../components/Skills/Skills';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';
import site from '../data/site.json';
import education from '../data/education.json';

export default function Home() {
  const basePath = process.env.NODE_ENV === 'production' ? '/Portfolio' : '';
  const { siteUrl, seo } = site;
  const { title, description, keywords } = seo;
  const shareImage = `${siteUrl}/${seo.shareImage}`;
  const fullName = site.name;
  const school = education.items[0].company;

  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>{title}</title>
        <meta name="title" content={title} />
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <meta name="author" content={fullName} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={shareImage} />
        <meta property="og:image:alt" content={seo.shareImageAlt} />
        <meta property="og:site_name" content={seo.siteName} />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={siteUrl} />
        <meta property="twitter:title" content={title} />
        <meta property="twitter:description" content={description} />
        <meta property="twitter:image" content={shareImage} />
        <meta property="twitter:image:alt" content={seo.shareImageAlt} />

        {/* Favicon */}
        <link rel="icon" href={`${basePath}/favicon.ico`} />
        <link rel="icon" type="image/png" sizes="16x16" href={`${basePath}/favicon-16x16.png`} />
        <link rel="icon" type="image/png" sizes="32x32" href={`${basePath}/favicon-32x32.png`} />
        <link rel="icon" type="image/png" sizes="48x48" href={`${basePath}/favicon-48x48.png`} />
        <link rel="icon" type="image/png" sizes="192x192" href={`${basePath}/favicon-192.png`} />
        <link rel="icon" type="image/png" sizes="512x512" href={`${basePath}/favicon-512x512.png`} />
        <link rel="apple-touch-icon" href={`${basePath}/apple-touch-icon.png`} />

        {/* Canonical URL */}
        <link rel="canonical" href={siteUrl} />

        {/* Structured Data - Person Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": fullName,
              "jobTitle": seo.jobTitle,
              "description": description,
              "url": siteUrl,
              "image": shareImage,
              "sameAs": seo.sameAs,
              "knowsAbout": seo.knowsAbout,
              "alumniOf": {
                "@type": "CollegeOrUniversity",
                "name": school
              },
              "hasOccupation": {
                "@type": "Occupation",
                "name": seo.jobTitle,
                "occupationLocation": {
                  "@type": "City",
                  "name": seo.location
                }
              }
            })
          }}
        />

        {/* Structured Data - Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": seo.siteName,
              "description": description,
              "url": siteUrl,
              "author": {
                "@type": "Person",
                "name": fullName
              },
              "inLanguage": "en-US"
            })
          }}
        />
      </Head>

      <div className="App">
        <Navbar />
        <Hero />
        <About />
        <Achievements />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </>
  );
}