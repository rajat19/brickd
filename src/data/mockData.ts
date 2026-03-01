import type { Project, BOQItem, TimelinePhase, Material } from '../types';

// ========================
// Indian States & Cities
// ========================
export const indianStates: Record<string, string[]> = {
    'Uttar Pradesh': ['Lucknow', 'Noida', 'Agra', 'Varanasi', 'Kanpur', 'Meerut'],
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad'],
    'Karnataka': ['Bangalore', 'Mysore', 'Hubli', 'Mangalore'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem', 'Trichy'],
    'Rajasthan': ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer'],
    'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot'],
    'Madhya Pradesh': ['Bhopal', 'Indore', 'Jabalpur', 'Gwalior'],
    'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Siliguri'],
    'Bihar': ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur'],
    'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad'],
    'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Tirupati', 'Guntur'],
    'Punjab': ['Chandigarh', 'Ludhiana', 'Amritsar', 'Jalandhar'],
    'Haryana': ['Gurgaon', 'Faridabad', 'Panipat', 'Ambala'],
    'Kerala': ['Kochi', 'Thiruvananthapuram', 'Kozhikode'],
    'Odisha': ['Bhubaneswar', 'Cuttack', 'Rourkela'],
    'Jharkhand': ['Ranchi', 'Jamshedpur', 'Dhanbad'],
    'Chhattisgarh': ['Raipur', 'Bilaspur', 'Korba'],
    'Uttarakhand': ['Dehradun', 'Haridwar', 'Rishikesh'],
    'Goa': ['Panaji', 'Margao', 'Vasco da Gama'],
    'Assam': ['Guwahati', 'Silchar', 'Dibrugarh'],
};

// ========================
// Mock Projects
// ========================
export const mockProjects: Project[] = [
    {
        id: 'proj-001',
        name: '2BHK Residential - Indore',
        plotSize: 1200,
        plotUnit: 'sqft',
        floors: 2,
        constructionType: 'rcc',
        use: 'residential',
        state: 'Madhya Pradesh',
        city: 'Indore',
        budgetLakh: 35,
        createdAt: '2026-02-15',
        status: 'in-progress',
        totalEstimate: 3250000,
        completionPercent: 42,
    },
    {
        id: 'proj-002',
        name: 'Commercial Shop - Jaipur',
        plotSize: 800,
        plotUnit: 'sqft',
        floors: 1,
        constructionType: 'load-bearing',
        use: 'commercial',
        state: 'Rajasthan',
        city: 'Jaipur',
        budgetLakh: 18,
        createdAt: '2026-02-20',
        status: 'planning',
        totalEstimate: 1650000,
        completionPercent: 0,
    },
    {
        id: 'proj-003',
        name: '3BHK Villa - Lucknow',
        plotSize: 2400,
        plotUnit: 'sqft',
        floors: 3,
        constructionType: 'rcc',
        use: 'residential',
        state: 'Uttar Pradesh',
        city: 'Lucknow',
        budgetLakh: 65,
        createdAt: '2026-01-10',
        status: 'completed',
        totalEstimate: 5800000,
        completionPercent: 100,
    },
];

// ========================
// Mock BOQ Items (for a typical 2BHK RCC)
// ========================
export const mockBOQItems: BOQItem[] = [
    // Structure
    { id: 'boq-01', category: 'structure', material: 'OPC 53 Grade Cement', specification: 'IS 12269 — UltraTech / ACC', quantity: 320, unit: 'bags (50kg)', unitRate: 380, total: 121600 },
    { id: 'boq-02', category: 'structure', material: 'Fe500 TMT Steel Bars', specification: 'IS 1786 — TATA Tiscon / JSW', quantity: 4.5, unit: 'MT', unitRate: 58000, total: 261000 },
    { id: 'boq-03', category: 'structure', material: 'River Sand (Fine)', specification: 'Zone II as per IS 383', quantity: 45, unit: 'brass', unitRate: 5500, total: 247500 },
    { id: 'boq-04', category: 'structure', material: 'Coarse Aggregate (20mm)', specification: 'IS 383 compliant', quantity: 38, unit: 'brass', unitRate: 3200, total: 121600 },
    { id: 'boq-05', category: 'structure', material: 'Red Clay Bricks', specification: '1st class — IS 3102', quantity: 18000, unit: 'nos', unitRate: 8, total: 144000 },
    { id: 'boq-06', category: 'structure', material: 'AAC Blocks (600×200×200)', specification: 'IS 2185 — Ultratech Xtralite', quantity: 1200, unit: 'nos', unitRate: 55, total: 66000 },

    // Finishing
    { id: 'boq-07', category: 'finishing', material: 'Vitrified Floor Tiles (2x2)', specification: 'Kajaria / Somany — Grade A', quantity: 1200, unit: 'sqft', unitRate: 45, total: 54000 },
    { id: 'boq-08', category: 'finishing', material: 'Wall Putty (White Cement)', specification: 'Birla White / JK', quantity: 60, unit: 'bags (40kg)', unitRate: 850, total: 51000 },
    { id: 'boq-09', category: 'finishing', material: 'Interior Emulsion Paint', specification: 'Asian Paints Tractor / Royale', quantity: 30, unit: 'litre', unitRate: 320, total: 9600 },
    { id: 'boq-10', category: 'finishing', material: 'Exterior Weather Coat', specification: 'Asian Paints Apex / Berger', quantity: 20, unit: 'litre', unitRate: 450, total: 9000 },
    { id: 'boq-11', category: 'finishing', material: 'Bathroom Wall Tiles', specification: 'Kajaria — 300×450mm', quantity: 400, unit: 'sqft', unitRate: 35, total: 14000 },
    { id: 'boq-12', category: 'finishing', material: 'Main Door (Teak Frame)', specification: 'Burma Teak / Indian Teak', quantity: 1, unit: 'nos', unitRate: 25000, total: 25000 },

    // Electrical
    { id: 'boq-13', category: 'electrical', material: 'Copper Wiring (1.5 sq mm)', specification: 'Havells / Polycab FR', quantity: 800, unit: 'metre', unitRate: 18, total: 14400 },
    { id: 'boq-14', category: 'electrical', material: 'Copper Wiring (2.5 sq mm)', specification: 'Havells / Polycab FR', quantity: 300, unit: 'metre', unitRate: 28, total: 8400 },
    { id: 'boq-15', category: 'electrical', material: 'MCB Distribution Board', specification: '8-way TPN — Schneider/Havells', quantity: 1, unit: 'nos', unitRate: 3500, total: 3500 },
    { id: 'boq-16', category: 'electrical', material: 'Modular Switches & Sockets', specification: 'Anchor Roma / Legrand', quantity: 45, unit: 'nos', unitRate: 180, total: 8100 },

    // Plumbing
    { id: 'boq-17', category: 'plumbing', material: 'CPVC Pipes (1/2 inch)', specification: 'Ashirvad / Supreme — IS 15778', quantity: 200, unit: 'metre', unitRate: 65, total: 13000 },
    { id: 'boq-18', category: 'plumbing', material: 'PVC Drainage Pipes (4 inch)', specification: 'IS 4985 — Prince / Finolex', quantity: 80, unit: 'metre', unitRate: 120, total: 9600 },
    { id: 'boq-19', category: 'plumbing', material: 'Bathroom Fittings Set', specification: 'Jaquar / Hindware — Standard', quantity: 2, unit: 'set', unitRate: 15000, total: 30000 },
    { id: 'boq-20', category: 'plumbing', material: 'Water Tank (Overhead)', specification: 'Sintex / Supreme — 1000L', quantity: 1, unit: 'nos', unitRate: 8500, total: 8500 },

    // Misc
    { id: 'boq-21', category: 'misc', material: 'Waterproofing (Terrace)', specification: 'Dr. Fixit / Sunanda', quantity: 800, unit: 'sqft', unitRate: 35, total: 28000 },
    { id: 'boq-22', category: 'misc', material: 'Aluminium Windows', specification: '3-track sliding — Domal / Jindal', quantity: 8, unit: 'nos', unitRate: 4500, total: 36000 },
];

// ========================
// Mock Timeline Phases
// ========================
export const mockTimeline: TimelinePhase[] = [
    { id: 'phase-01', name: 'Site Preparation & Excavation', startWeek: 1, durationWeeks: 2, status: 'completed', description: 'PCC, levelling, boundary marking, soil testing', color: '#f97316' },
    { id: 'phase-02', name: 'Foundation', startWeek: 3, durationWeeks: 3, status: 'completed', description: 'Footing, plinth beam, DPC, anti-termite treatment', color: '#eab308' },
    { id: 'phase-03', name: 'Superstructure (Ground Floor)', startWeek: 6, durationWeeks: 5, status: 'in-progress', description: 'Columns, beams, slab casting, curing', color: '#22c55e' },
    { id: 'phase-04', name: 'Superstructure (First Floor)', startWeek: 11, durationWeeks: 5, status: 'upcoming', description: 'Columns, beams, slab casting, curing', color: '#3b82f6' },
    { id: 'phase-05', name: 'Brickwork & Masonry', startWeek: 16, durationWeeks: 4, status: 'upcoming', description: 'External walls, internal partitions, lintels', color: '#8b5cf6' },
    { id: 'phase-06', name: 'Plumbing & Electrical (Rough)', startWeek: 20, durationWeeks: 3, status: 'upcoming', description: 'Pipe laying, conduit laying, DB box placement', color: '#ec4899' },
    { id: 'phase-07', name: 'Plastering', startWeek: 23, durationWeeks: 3, status: 'upcoming', description: 'Internal, external plastering, curing', color: '#14b8a6' },
    { id: 'phase-08', name: 'Flooring & Tiling', startWeek: 26, durationWeeks: 3, status: 'upcoming', description: 'Vitrified tiles, bathroom tiles, kitchen platform', color: '#f43f5e' },
    { id: 'phase-09', name: 'Finishing & Painting', startWeek: 29, durationWeeks: 3, status: 'upcoming', description: 'Putty, primer, emulsion, exterior paint', color: '#06b6d4' },
    { id: 'phase-10', name: 'Fixtures & Handover', startWeek: 32, durationWeeks: 2, status: 'upcoming', description: 'Plumbing fixtures, switches, cleaning, handover', color: '#84cc16' },
];

// ========================
// Mock Materials Tracking
// ========================
export const mockMaterials: Material[] = [
    { id: 'mat-01', name: 'OPC 53 Cement', category: 'Structure', requiredQty: 320, procuredQty: 180, unit: 'bags', status: 'pending', vendor: 'UltraTech Dealer - Indore', estimatedCost: 121600 },
    { id: 'mat-02', name: 'Fe500 TMT Steel', category: 'Structure', requiredQty: 4.5, procuredQty: 4.5, unit: 'MT', status: 'procured', vendor: 'TATA Tiscon Distributor', estimatedCost: 261000 },
    { id: 'mat-03', name: 'River Sand', category: 'Structure', requiredQty: 45, procuredQty: 25, unit: 'brass', status: 'pending', vendor: 'Local Mandi - Narmada', estimatedCost: 247500 },
    { id: 'mat-04', name: 'Coarse Aggregate', category: 'Structure', requiredQty: 38, procuredQty: 38, unit: 'brass', status: 'procured', vendor: 'Crusher Unit - Dewas', estimatedCost: 121600 },
    { id: 'mat-05', name: 'Red Clay Bricks', category: 'Structure', requiredQty: 18000, procuredQty: 10000, unit: 'nos', status: 'in-transit', vendor: 'Brick Kiln - Mhow', estimatedCost: 144000 },
    { id: 'mat-06', name: 'Vitrified Tiles (2x2)', category: 'Finishing', requiredQty: 1200, procuredQty: 0, unit: 'sqft', status: 'pending', estimatedCost: 54000 },
    { id: 'mat-07', name: 'Wall Putty', category: 'Finishing', requiredQty: 60, procuredQty: 0, unit: 'bags', status: 'pending', estimatedCost: 51000 },
    { id: 'mat-08', name: 'CPVC Pipes', category: 'Plumbing', requiredQty: 200, procuredQty: 200, unit: 'metre', status: 'procured', vendor: 'Ashirvad Dealer', estimatedCost: 13000 },
    { id: 'mat-09', name: 'Copper Wiring (1.5mm)', category: 'Electrical', requiredQty: 800, procuredQty: 400, unit: 'metre', status: 'in-transit', vendor: 'Havells Distributor', estimatedCost: 14400 },
    { id: 'mat-10', name: 'Aluminium Windows', category: 'Misc', requiredQty: 8, procuredQty: 0, unit: 'nos', status: 'pending', estimatedCost: 36000 },
];

// ========================
// Category Colors for Charts
// ========================
export const categoryColors: Record<string, string> = {
    structure: '#f97316',
    finishing: '#8b5cf6',
    electrical: '#3b82f6',
    plumbing: '#22c55e',
    misc: '#64748b',
};

export const categoryLabels: Record<string, string> = {
    structure: 'Structure',
    finishing: 'Finishing',
    electrical: 'Electrical',
    plumbing: 'Plumbing',
    misc: 'Miscellaneous',
};
