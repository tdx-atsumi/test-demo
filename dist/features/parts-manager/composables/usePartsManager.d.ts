import { ZeroCodeData, TypeData, PartData, ComponentData } from '../../../types';

type EditingLevel = 'type' | 'part' | null;
type EditingPart = {
    type: TypeData;
    partIndex: number;
    part: PartData;
    isNewPart?: boolean;
};
export declare function usePartsManager(cmsData: ZeroCodeData): {
    reorderSourcePart: import('vue').Ref<{
        type: string;
        partIndex: number;
    } | null, {
        type: string;
        partIndex: number;
    } | {
        type: string;
        partIndex: number;
    } | null>;
    handleReorderClick: (type: TypeData, partIndex: number) => void;
    canReorderParts: (source: {
        type: string;
        partIndex: number;
    }, target: {
        type: string;
        partIndex: number;
    }) => boolean;
    cancelReorder: () => void;
    activeCategory: import('vue').Ref<"common" | "individual", "common" | "individual">;
    selectedType: import('vue').Ref<{
        id: string;
        type: string;
        description: string;
        parts: {
            id: string;
            title: string;
            description: string;
            body: string;
            slots?: Record<string, {
                allowedParts?: string[];
            }> | undefined;
            slotOnly?: boolean | undefined;
        }[];
    } | null, TypeData | {
        id: string;
        type: string;
        description: string;
        parts: {
            id: string;
            title: string;
            description: string;
            body: string;
            slots?: Record<string, {
                allowedParts?: string[];
            }> | undefined;
            slotOnly?: boolean | undefined;
        }[];
    } | null>;
    editingType: import('vue').Ref<{
        id: string;
        type: string;
        description: string;
        parts: {
            id: string;
            title: string;
            description: string;
            body: string;
            slots?: Record<string, {
                allowedParts?: string[];
            }> | undefined;
            slotOnly?: boolean | undefined;
        }[];
    } | null, TypeData | {
        id: string;
        type: string;
        description: string;
        parts: {
            id: string;
            title: string;
            description: string;
            body: string;
            slots?: Record<string, {
                allowedParts?: string[];
            }> | undefined;
            slotOnly?: boolean | undefined;
        }[];
    } | null>;
    editingPart: import('vue').Ref<{
        type: {
            id: string;
            type: string;
            description: string;
            parts: {
                id: string;
                title: string;
                description: string;
                body: string;
                slots?: Record<string, {
                    allowedParts?: string[];
                }> | undefined;
                slotOnly?: boolean | undefined;
            }[];
        };
        partIndex: number;
        part: {
            id: string;
            title: string;
            description: string;
            body: string;
            slots?: Record<string, {
                allowedParts?: string[];
            }> | undefined;
            slotOnly?: boolean | undefined;
        };
        isNewPart?: boolean | undefined;
    } | null, EditingPart | {
        type: {
            id: string;
            type: string;
            description: string;
            parts: {
                id: string;
                title: string;
                description: string;
                body: string;
                slots?: Record<string, {
                    allowedParts?: string[];
                }> | undefined;
                slotOnly?: boolean | undefined;
            }[];
        };
        partIndex: number;
        part: {
            id: string;
            title: string;
            description: string;
            body: string;
            slots?: Record<string, {
                allowedParts?: string[];
            }> | undefined;
            slotOnly?: boolean | undefined;
        };
        isNewPart?: boolean | undefined;
    } | null>;
    editingLevel: import('vue').Ref<EditingLevel, EditingLevel>;
    isCreatingNew: import('vue').Ref<boolean, boolean>;
    currentTypes: import('vue').ComputedRef<TypeData[]>;
    groupedPartsByType: import('vue').ComputedRef<{
        type: string;
        parts: {
            _partIndex: number;
            _displayPart: PartData;
            id: string;
            type: string;
            description: string;
            parts: PartData[];
        }[];
    }[]>;
    selectType: (type: TypeData) => void;
    startCreating: () => void;
    startEditingType: (type: TypeData) => void;
    startEditingPart: (type: TypeData, partIndex: number) => void;
    addPartToType: (type: TypeData) => Promise<void>;
    saveType: () => Promise<void>;
    savePart: () => Promise<void>;
    deletePart: (type: TypeData & {
        _partIndex?: number;
    }) => void;
    checkTypeUsage: (typeName: string) => Array<{
        path: string;
        component: ComponentData;
    }>;
    cancelEditingType: () => void;
    cancelEditingPart: () => void;
    getPartPreviewHtml: (type: TypeData, part: PartData) => string;
    validateType: (type: TypeData) => {
        valid: boolean;
        errors: string[];
    };
    addPartSlot: (partIndex: number, slotName?: string) => void;
    removePartSlot: (partIndex: number, slotName: string) => void;
    updatePartSlotAllowedParts: (partIndex: number, slotName: string, value: string[]) => void;
    getAvailableSlotsForPart: (partIndex: number) => string[];
    extractSlotsFromTemplate: (template: string) => string[];
    reorderSourceType: import('vue').Ref<string | null, string | null>;
    startReorderType: (type: string) => void;
    deletePartType: (type: string) => void;
};
export {};
//# sourceMappingURL=usePartsManager.d.ts.map