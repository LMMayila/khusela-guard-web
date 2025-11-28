import Head from 'next/head'
import React from 'react'

// IMPORTANT: This page now safely runs even if Tailwind is not fully configured.
// It no longer imports modules that may cause ESM errors (Image, Link).
// Styling falls back to plain CSS if Tailwind isn't available.
// If Tailwind IS installed, classes will work normally.

// OPTIONAL (uncomment if Tailwind is installed):
// import '../styles/globals.css'

export default function Home() {
  return (
    <>
      <Head>
        <title>KhuselaGuard — Livestock Security & Tracking</title>
        <meta
          name="description"
          content="KhuselaGuard — solar-powered, real-time livestock security and tracking built for South African farms."
        />
      </Head>

      <main
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(to bottom, #f9fafb, white, #f3f4f6)',
          color: '#1f2937',
          fontFamily: 'sans-serif',
          paddingBottom: '4rem'
        }}
      >
        <header
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '2rem 1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: '#065f46',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold'
              }}
            >
              KG
            </div>
            <div>
              <h1 style={{ fontSize: '1.25rem', fontWeight: 600 }}>KhuselaGuard</h1>
              <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                Livestock Security · IoT · Solar
              </p>
            </div>
          </div>
        </header>

        {/* HERO */}
        <section
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '3rem 1.5rem',
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3rem'
          }}
        >
          <div>
            <h2
              style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1.2 }}
            >
              Protect what matters. Track every step.
            </h2>
            <p style={{ marginTop: '1rem', fontSize: '1.125rem', color: '#4b5563' }}>
              KhuselaGuard is a solar-powered, real-time livestock security system
              engineered for rural African farms. Instant theft alerts, reliable GPS
              tracking, and low-maintenance hardware — built by local engineers.
            </p>

            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
              <a
                href="#pilot"
                style={{
                  padding: '0.75rem 1.5rem',
                  background: '#065f46',
                  color: 'white',
                  borderRadius: '8px',
                  textDecoration: 'none'
                }}
              >
                Join the Pilot
              </a>
              <a
                href="#technology"
                style={{
                  padding: '0.75rem 1.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  color: '#1f2937'
                }}
              >
                How it works
              </a>
            </div>

            <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
              <strong>Hardware status:</strong> 85% validated · Antenna fix in
              progress · Target launch: <strong>Dec 18, 2025</strong>
            </p>

            <p style={{ marginTop: '1rem' }}>
              <a
                style={{ fontSize: '0.875rem', color: '#065f46' }}
                href="/mnt/data/KhuselaGuard_Hardware Test_results.pdf"
                download
              >
                Download hardware test report (PDF)
              </a>
            </p>
          </div>
        </section>

        {/* Simplified fallback components (no Tailwind) */}
        <section id="technology" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Technology</h3>
          <p style={{ marginTop: '0.75rem', color: '#4b5563' }}>
            Built for Africa. Designed for farmers. Tested for reliability.
          </p>

          <div style={{ marginTop: '1.5rem' }}>
            <TechCard title="Core Hardware" text="ESP32-S3, BG96 LTE, MPU6050, BQ25504 solar harvester, 2000mAh LiPo battery." />
            <TechCard title="Power Management" text="Adaptive modes, long battery life, MPPT solar charging." />
            <TechCard title="Connectivity" text="4G LTE+GNSS tracking with secure HTTPS communication." />
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Contact</h3>

          <div style={{ marginTop: '1rem' }}>
            <p>Email: info@cyberneticsdesigns.co.za</p>
            <p>Support: support@cyberneticsdesigns.co.za</p>
            <p>Phone: +27 62 032 6012</p>
          </div>
        </section>
      </main>
    </>
  );
}

function TechCard({ title, text }) {
  return (
    <div
      style={{
        background: 'white',
        marginTop: '1rem',
        padding: '1rem',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}
    >
      <h4 style={{ fontWeight: 600 }}>{title}</h4>
      <p style={{ color: '#4b5563', marginTop: '0.25rem' }}>{text}</p>
    </div>
  );
}
