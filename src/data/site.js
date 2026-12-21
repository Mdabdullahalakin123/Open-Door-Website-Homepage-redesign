const BASE = 'https://overheaddoorcookinlet.com'

export const site = {
  phone: '(906) 936-3117',
  phoneHref: '(906) 936-3117',
  contactHref: `${BASE}/contact/`,
  nav: [
    {
      label: 'Service',
      href: `${BASE}/garage-door-service-repair/`,
      children: [{ label: 'Service Area', href: `${BASE}/garage-door-service-area/` }],
    },
    {
      label: 'Products',
      children: [
        { label: 'Residential Garage Doors', href: `${BASE}/residential-garage-doors/` },
        { label: 'Residential Garage Door Openers', href: `${BASE}/residential-garage-door-openers/` },
        { label: 'Residential Garage Door Accessories', href: `${BASE}/residential-garage-door-accessories/` },
        { label: 'Commercial Garage Doors', href: `${BASE}/commercial-garage-doors/` },
        { label: 'Commercial Openers & Accessories', href: `${BASE}/commercial-garage-door-openers-accessories/` },
        { label: 'Loading Dock Equipment', href: `${BASE}/loading-dock-equipment/` },
        { label: 'Gate Operators', href: `${BASE}/gate-operators/` },
      ],
    },
    { label: 'About us', href: `${BASE}/about-us/` },
    {
      label: 'Locations',
      children: [
        { label: 'Anchorage, Alaska', href: `${BASE}/anchorage-alaska/` },
        { label: 'Eagle River/Mat-Su Valley', href: `${BASE}/eagle-river-mat-su-valley/` },
      ],
    },
    { label: 'Resources', href: `${BASE}/garage-door-resources/` },
    { label: 'Pictures', href: `${BASE}/garage-door-pictures/` },
    { label: 'Promotions', href: `${BASE}/promotions/` },
    { label: 'Careers', href: `${BASE}/careers/` },
  ],
  offices: [
    { name: 'Anchorage', address: ['6514 Greenwood Street', 'Anchorage, AK 99518'] },
    { name: 'Eagle River / Mat-Su Valley', address: ['5753 East Blue Lupine Drive', 'Palmer, AK 99645'] },
  ],
}