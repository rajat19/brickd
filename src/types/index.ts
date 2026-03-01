// ========================
// BRICKD Type Definitions
// ========================

export type ConstructionType = 'rcc' | 'load-bearing';
export type ProjectUse = 'residential' | 'commercial' | 'mixed';
export type PlotUnit = 'sqft' | 'sqyard';
export type MaterialStatus = 'procured' | 'pending' | 'in-transit';
export type PhaseStatus = 'completed' | 'in-progress' | 'upcoming';

export interface Project {
    id: string;
    name: string;
    plotSize: number;
    plotUnit: PlotUnit;
    floors: number;
    constructionType: ConstructionType;
    use: ProjectUse;
    state: string;
    city: string;
    budgetLakh: number;
    createdAt: string;
    status: 'planning' | 'in-progress' | 'completed';
    totalEstimate?: number;
    completionPercent: number;
}

export interface BOQItem {
    id: string;
    category: 'structure' | 'finishing' | 'electrical' | 'plumbing' | 'misc';
    material: string;
    specification: string;
    quantity: number;
    unit: string;
    unitRate: number;
    total: number;
}

export interface TimelinePhase {
    id: string;
    name: string;
    startWeek: number;
    durationWeeks: number;
    status: PhaseStatus;
    description: string;
    color: string;
}

export interface Material {
    id: string;
    name: string;
    category: string;
    requiredQty: number;
    procuredQty: number;
    unit: string;
    status: MaterialStatus;
    vendor?: string;
    estimatedCost: number;
}

export interface UserSettings {
    language: 'en' | 'hi' | 'hinglish';
    theme: 'light' | 'dark' | 'corporate';
    state: string;
    city: string;
}

export interface NewProjectFormData {
    name: string;
    plotSize: number;
    plotUnit: PlotUnit;
    floors: number;
    constructionType: ConstructionType;
    use: ProjectUse;
    state: string;
    city: string;
    budgetLakh: number;
}
