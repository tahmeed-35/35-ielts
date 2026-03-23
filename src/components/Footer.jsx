import guruImg from '../assets/guru-tahyee.png';

export default function Footer() {
  const whatsappNumber = '8801XXXXXXXXX'; // Replace with actual number
  const whatsappMsg = encodeURIComponent('Hello, I would like to book a 1-on-1 IELTS consultation.');

  return (
    <footer
      style={{
        background: '#000000',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        color: '#FFFFFF',
        fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
      }}
    >
      <div
        className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center md:items-start gap-8"
      >
        {/* LEFT — Photo */}
        <div className="shrink-0 flex flex-col items-center gap-3">
          <img
            src={guruImg}
            alt="IELTS Expert — Guru Tahyee"
            className="rounded-2xl object-cover"
            style={{
              width: '130px',
              height: '160px',
              border: '2px solid rgba(220,38,38,0.35)',
              boxShadow: '0 0 24px rgba(220,38,38,0.15)',
            }}
          />
        </div>

        {/* RIGHT — Content */}
        <div className="flex-1 flex flex-col gap-5 text-center md:text-left">
          {/* Branding */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: '#DC2626' }}>
              35IELTS
            </p>
            <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-2">
              Ready to hit your target band?<br />
              <span style={{ color: '#DC2626' }}>Let's get you there — together.</span>
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Personalised 1-on-1 IELTS coaching. Strategy-driven. Expert-led. Results-focused.
              Book a private consultation and get a customised plan tailored to your exact score target.
            </p>
          </div>

          {/* CTA + Social */}
          <div className="flex flex-col sm:flex-row items-center md:items-center gap-4">
            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #25D366, #128C7E)',
                color: '#FFFFFF',
                textDecoration: 'none',
                boxShadow: '0 0 24px rgba(37,211,102,0.25)',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 36px rgba(37,211,102,0.45)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 0 24px rgba(37,211,102,0.25)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              {/* WhatsApp icon */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Book 1-on-1 Consultation
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300"
              style={{
                background: 'rgba(10,102,194,0.15)',
                border: '1px solid rgba(10,102,194,0.3)',
                color: '#60A5FA',
                textDecoration: 'none',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(10,102,194,0.25)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(10,102,194,0.15)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
          </div>

          {/* Bottom bar */}
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
            © {new Date().getFullYear()} 35IELTS. All rights reserved. Not affiliated with IDP, British Council, or Cambridge Assessment.
          </p>
        </div>
      </div>
    </footer>
  );
}
