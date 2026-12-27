const UP = 'https://overheaddoorcookinlet.com/wp-content/uploads/'
const PR = 'https://overheaddoorcookinlet.com/product/'
const BASE = 'https://overheaddoorcookinlet.com/'
const item = (title, img, link, cta) => ({ title, img: UP + img, link, cta })

export const residential = [
  item('Allura® Collection Garage Doors', '2023/05/O-RD-Allura-silver-1030x579.webp', PR + 'allura-collection-garage-doors/'),
  item('Thermacore® Wind Load Garage Doors', '2023/05/Thermacore-Long-Model-903-Black-Stockton-3-1030x579.webp', PR + 'thermacore-wind-load-garage-doors/'),
  item('Durafirm Collection® Garage Doors', '2023/05/Durafirm-V5-Model-3560-872-Adobe-Cream-Stockton-1030x579.webp', PR + 'durafirm-collectiondurafirm-collection-garage-doors/'),
  item('Carriage House Collection Garage Doors', '2023/05/Carriage-House-Horizontal-Vertical-Overlays-Model-7540-307-Walnut-Plain-Square-1030x579.webp', PR + 'carriage-house-collection-garage-doors/'),
  item('Courtyard Collection® Wind Load Garage Doors', '2023/05/Courtyard-Collection-WindStorm7565-Vertical-Overlay-Panel-Gray-SiouxFalls-1030x579.webp', PR + 'courtyard-collection-wind-load-garage-doors/'),
  item('Traditional Wood Garage Doors', '2023/05/Traditional-Wood-Raised-Panel-Finger-Joint-Model-3260-454-Real-Sunray-2-1030x579.webp', PR + 'traditional-wood-garage-doors/'),
  item('Impression Steel Collection® Garage Doors', '2023/05/O-RD-Impression-Steel-Recessed-Panel-Model-5800-502-Black-Plain-Long-1030x579.webp', PR + 'impression-steel-collection-garage-doors/'),
  item('Signature® Carriage Collection Garage Doors', '2023/05/SignatureCarriage-580S-Sierra-2-1030x579.webp', PR + 'signature-carriage-collection-garage-doors/'),
  item('Envy™ Collection Garage Doors', '2023/05/Envy-Model-9980-956-Mirrored-Gray-Glass-1030x579.webp', PR + 'envy-collection-garage-doors/'),
  item('Courtyard Collection® Garage Doors', '2023/05/Courtyard-Model7560-H-White-Stockbridge-DecorativeHardware-1030x579.webp', PR + 'courtyard-collection-garage-doors/'),
  item('Impression Fiberglass Collection® Garage Doors', '2023/05/Impression-Vertical-Long-Panel-Model-7800-983-Cherry-6-Window-3-1030x579.webp', PR + 'impression-fiberglass-collection-garage-doors/'),
  item('Modern Aluminum Garage Doors', '2023/05/Modern-Aluminum-Model-9920-521-Black-Satin-1030x579.webp', PR + 'modern-aluminum-garage-doors/'),
  item('Thermacore® Insulated Garage Doors', '2023/05/Thermacore-Flush-Panel-Model-5740-195-Brown-Vertical-Window-Column-6-1030x579.webp', PR + 'thermacore-insulated-garage-doors/'),
  item('Traditional Steel Garage Doors', '2023/05/Traditional-Steel-Long-Panel-Model-1500-181-White-LongWindow-2-1030x579.webp', PR + 'traditional-steel-garage-doors/'),
]

export const commercial = [
  item('High-Speed Metal Garage Doors', '2023/05/RapidView-999-Daytona3-1030x579.webp', PR + 'high-speed-metal-garage-doors/'),
  item('Security Grilles', '2023/05/Grilles-model670-1030x579.webp', PR + 'security-grilles/'),
  item('Sectional Steel Commercial Garage Doors', '2023/05/Sectional-Steel-Model-416-3-HIGH-1030x579.webp', PR + 'sectional-steel-commercial-garage-doors/'),
  item('Aluminum Glass Garage Doors', '2021/04/overhead_door_aluminum_glass-1030x579.jpg', PR + 'aluminum-glass-garage-doors/'),
  item('Rolling Sheet Commercial Doors', '2023/05/RollingSheet-770-1-HIGH-1030x579.webp', PR + 'rolling-sheet-commercial-doors/'),
  item('WindStorm™ Garage Doors', '2023/05/Sectional-Steel-Wind-Load-Model-427-1-1030x579.webp', PR + 'windstorm-garage-doors/'),
  item('Rolling Steel Storm Shelter Doors', '2023/05/Rolling-steel-shelter-door-1030x580.webp', PR + 'rolling-steel-storm-shelter-doors/'),
  item('High-Speed Fabric Doors', '2023/05/RapidFlex-994-Denver-1030x579.webp', PR + 'high-speed-fabric-doors/'),
  item('Insulated Sectional Steel Garage Doors', '2021/04/overhead_door_insulated_sectional_steel-1030x579.jpg', PR + 'insulated-sectional-steel-garage-doors/'),
  item('Fire-Rated Garage Doors', '2023/05/FireDoor-1030x579.webp', PR + 'fire-rated-garage-doors/'),
  item('Thermacore® Commercial Garage Doors', '2021/04/overhead_door_thermacore-1030x579.jpg', PR + 'thermacore-commercial-garage-doors/'),
  item('Rolling Shutter Commercial Doors', '2023/05/Allura-653-Powdercoat-Perforated-1030x579.webp', PR + 'rolling-shutter-commercial-doors/'),
    item('Rolling Counter Doors', '2023/05/Counter-Door-Model-651-652-1-1030x579.webp', PR + 'rolling-counter-doors/'),
  item('High-Speed Insulated Fabric Doors', '2023/05/RapidFreeze-997-Blue-beverage-2-1-1030x580.webp', PR + 'high-speed-insulated-fabric-doors/'),
  item('Rolling Service Doors', '2023/05/RollingDoor-Model610-1030x579.webp', PR + 'rolling-service-doors/'),
  item('High-Speed Rubber Doors', '2023/05/RapidFlex-995-outside-1-1030x579.webp', PR + 'high-speed-rubber-doors/'),
]

export const openers = [
  item('Residential Garage Door Openers', '2024/04/ohd-odyssey-1200.webp', BASE + 'residential-garage-door-openers/', 'Learn More'),
  item('Residential Garage Door Accessories', '2024/04/overhead-door-anywhere-app.webp', BASE + 'residential-garage-door-accessories/', 'Learn More'),
  item('Commercial Openers & Accessories', '2024/04/odc-rsx-door-operator.webp', BASE + 'commercial-garage-door-openers-accessories/', 'Learn More'),
]