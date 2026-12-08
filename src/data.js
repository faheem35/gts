export const I = (n) => `/img/${n}.jpg`

export const categories = {
  'Electrical & control': {
    gallery: [['Back boxes with cover', 'box-galv'], ['Fire alarm boxes', 'box-red'], ['Control panel boxes', 'box-grey'], ['DB boxes with vision panel', 'box-white'], ['Industrial cabinets', 'panel']],
    also: ['Custom-made canopies', 'Camera poles with mounting plate', 'Stainless steel camera poles', 'Solar panel poles with battery boxes', 'Access card poles', 'Stainless steel sunshade & mounting plates'],
  },
  'Hospital & hospitality': {
    gallery: [['Stainless & mild steel storage cabinets', 'mesh'], ['Medical and utility cabinets', 'cabinet-blue'], ['Canteen tables and benches', 'table'], ['Canteen seating, stainless frame', 'canteen']],
    also: ['Food serving trolleys', 'Chiller doors', 'Stainless steel mesh trolleys', 'Crate storage racks', 'GN container trolleys', 'Infusion stand, SS316', 'Medication trolleys with drawers', 'Narcotic cabinets', 'Isolation carts', 'Mayo stand'],
  },
  'Lockers & storage': {
    gallery: [['Multi-door lockers', 'lockers'], ['Tall compartment lockers', 'lockers-tall'], ['Personal lockers', 'locker-blue'], ['Mesh storage cabinets', 'mesh']],
    also: [],
  },
  'Cladding & interiors': {
    gallery: [['Lift cladding', 'lift2'], ['Lift door surrounds', 'lift1'], ['Custom ceiling lights', 'lights1'], ['Wall-mounted lights', 'lights2'], ['Pendant lights', 'pendant']],
    also: ['OT wall cladding, SS316', 'Kitchen wall cladding works'],
  },
  'Railings & laser-cut': {
    gallery: [['Stainless steel handrails', 'rail'], ['Cable balustrade', 'stairs'], ['Laser-cut screen enclosure', 'screen']],
    also: ['Stainless steel handrails'],
  },
}
export const productCount = Object.values(categories).reduce((n, c) => n + c.gallery.length + c.also.length, 0)

export const clients = ['Tawazun Industrial Park', 'James L Williams', 'Descon', 'SIBCA', 'Burjeel Hospital', 'Federal Electric', 'Massaed', 'LLH Hospital', 'La Brioche', 'Darwish Bin Ahmed & Sons', 'Transiz', 'Marriott Hotels & Resorts', 'Wellness One Day Surgery Center', 'Mubadala', 'GAC Marine', 'Voyage Marine Automation']

export const steps = [
  ['Laser cutting', 'Accurate profiles and decorative panels cut straight from your drawing.', 'laser'],
  ['Bending', 'Press-brake forming for boxes, cabinets, doors and enclosures.', 'bend'],
  ['Welding', 'Mild steel and stainless steel (SS316) joined and finished by our welders.', 'weld2'],
  ['Powder coating', 'An even, durable finish in the colour your project needs.', 'powder2'],
]

export const jobs = [
  ['Welder (MIG / TIG)', 'Workshop, Musaffah', 'Weld mild steel and stainless steel assemblies from drawings. Experience with SS316 preferred.'],
  ['CNC Laser Operator', 'Workshop, Musaffah', 'Set up and run laser cutting jobs, read DXF files and check cut quality.'],
  ['Sheet Metal Fabricator', 'Workshop, Musaffah', 'Bend, assemble and finish enclosures, cabinets and trolleys.'],
  ['Powder Coating Technician', 'Workshop, Musaffah', 'Prepare surfaces, spray and cure to the specified colour and thickness.'],
  ['QC Inspector', 'Workshop, Musaffah', 'Check each stage of production against the customer specification.'],
]
