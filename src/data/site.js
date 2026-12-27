const BASE = 'https://overheaddoorcookinlet.com'

export const site = {
  // ফোন নম্বর বদলাতে হলে শুধু এই দুই লাইন বদলান
  phone: '(906) 936-3117',
  phoneHref: 'tel:+19069363117',

  contactHref: `${BASE}/contact/`,

  // প্রধান নেভবার
  nav: [
      {
      label: 'Residential',
      target: '#product-list',
      tab: 'residential',
      children: [
        { label: 'Residential Garage Doors', href: `${BASE}/residential-garage-doors/` },
        { label: 'Residential Garage Door Openers', href: `${BASE}/residential-garage-door-openers/` },
        { label: 'Residential Garage Door Accessories', href: `${BASE}/residential-garage-door-accessories/` },
      ],
    },
    {
      label: 'Commercial',
      target: '#product-list',
      tab: 'commercial',
      children: [
        { label: 'Commercial Garage Doors', href: `${BASE}/commercial-garage-doors/` },
        { label: 'Commercial Openers & Accessories', href: `${BASE}/commercial-garage-door-openers-accessories/` },
        { label: 'Loading Dock Equipment', href: `${BASE}/loading-dock-equipment/` },
        { label: 'Gate Operators', href: `${BASE}/gate-operators/` },
      ],
    },
    {
      label: 'Service',
      href: `${BASE}/garage-door-service-repair/`,
      children: [
        { label: 'Service & Repair', href: `${BASE}/garage-door-service-repair/` },
        { label: 'Residential Sales & Installation', href: `${BASE}/residential-garage-doors/` },
        { label: 'Commercial Sales & Installation', href: `${BASE}/commercial-garage-doors/` },
        { label: 'Anchorage', href: `${BASE}/anchorage-garage-door-service-repair/` },
        { label: 'Eagle River', href: `${BASE}/eagle-river-garage-door-service-repair/` },
        { label: 'Palmer', href: `${BASE}/palmer-garage-door-service-repair/` },
        { label: 'Wasilla', href: `${BASE}/wasilla-garage-door-service-repair/` },
        { label: 'All service areas →', href: `${BASE}/garage-door-service-area/` },
      ],
    },

    {
      label: 'Locations',
      children: [
        { label: 'Anchorage, Alaska', href: `${BASE}/anchorage-alaska/` },
        { label: 'Eagle River/Mat-Su Valley', href: `${BASE}/eagle-river-mat-su-valley/` },
      ],
    },
    { label: 'Offers', href: `${BASE}/promotions/`, highlight: true },
  ],

  // টপ বারের ডানে (ফোনে মেনুর ভেতরে) দেখানো কম গুরুত্বপূর্ণ লিংক
  utility: [
    { label: 'Resources', href: `${BASE}/garage-door-resources/` },
    { label: 'Gallery', href: `${BASE}/garage-door-pictures/` },
    { label: 'Careers', href: `${BASE}/careers/` },
    { label: 'About us', href: `${BASE}/about-us/` },
  ],

  offices: [
    { name: 'Anchorage', address: ['6514 Greenwood Street', 'Anchorage, AK 99518'] },
    { name: 'Eagle River / Mat-Su Valley', address: ['5753 East Blue Lupine Drive', 'Palmer, AK 99645'] },
  ],
}