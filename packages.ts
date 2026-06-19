@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Plus Jakarta Sans", "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Outfit", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Outfit", ui-sans-serif, system-ui, sans-serif;
  
  --color-royal-gold: #D4A017;
  --color-navy-blue: #001F5B;
  --color-soft-gray: #F4F4F7;
}

/* Apply global font pairings */
html, body {
  font-family: var(--font-sans);
  background-color: #FFFFFF;
  color: var(--color-navy-blue);
  scroll-behavior: smooth;
}

h1, h2, h3, .logo-text, .brand-title, .font-display {
  font-family: var(--font-display);
}

/* Section headings layout container */
.section-title {
  font-family: var(--font-serif);
  font-size: 1.25rem; /* 20px */
  font-weight: 700;
  border-left: 4px solid var(--color-royal-gold);
  padding-left: 12px;
  color: var(--color-navy-blue);
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Override standard Slate colors to matching theme elements */
.bg-slate-50, .bg-slate-100/50 {
  background-color: #F4F4F7 !important;
}

.bg-slate-100 {
  background-color: #F4F4F7 !important;
}

/* High Density card layout matching Design HTML styling */
.density-card {
  background-color: #FFFFFF;
  border-radius: 8px !important;
  border: 1px solid #E5E7EB;
  padding: 10px !important;
  gap: 12px !important;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05) !important;
}

.density-card img, .density-card .package-img {
  border-radius: 6px !important;
  width: 80px !important;
  height: 80px !important;
  object-fit: cover !important;
}

.density-card h3 {
  font-family: var(--font-sans);
  font-size: 15px !important;
  font-weight: 700 !important;
  margin: 0 !important;
}

.density-card p {
  font-size: 12px !important;
  color: #666666 !important;
  margin: 4px 0 !important;
}

.density-price {
  color: var(--color-royal-gold);
  font-weight: 700;
  font-size: 14px;
}

/* Apply density button transformations */
button {
  transition: all 0.2s ease-in-out;
}

/* Fine-tune layout densities */
.rounded-3xl, .rounded-\[40px\] {
  border-radius: 12px !important;
}

.rounded-2xl, .rounded-xl {
  border-radius: 8px !important;
}
