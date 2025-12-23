import { Ref } from 'vue';
import { ZeroCodeData, ComponentData, TypeData, PartData, SlotConfig } from '../../../types';

export declare function useAddMode(cmsData: ZeroCodeData, previewArea: Ref<HTMLElement | null>, renderComponentToHtml: (component: ComponentData, path: string) => string): {
    addTargetPath: Ref<string | null, string | null>;
    addSelectedType: Ref<{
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
    addSelectedPart: Ref<{
        id: string;
        title: string;
        description: string;
        body: string;
        slots?: Record<string, {
            allowedParts?: string[];
        }> | undefined;
        slotOnly?: boolean | undefined;
    } | null, PartData | {
        id: string;
        title: string;
        description: string;
        body: string;
        slots?: Record<string, {
            allowedParts?: string[];
        }> | undefined;
        slotOnly?: boolean | undefined;
    } | null>;
    clickedComponent: Ref<{
        [x: string]: any;
        id: string;
        part_id: string;
        slots?: Record<string, ComponentData[] | SlotConfig> | undefined;
    } | null, ComponentData | {
        [x: string]: any;
        id: string;
        part_id: string;
        slots?: Record<string, ComponentData[] | SlotConfig> | undefined;
    } | null>;
    addPartCategory: Ref<"common" | "individual", "common" | "individual">;
    addTypeTab: Ref<string | null, string | null>;
    keepAdding: Ref<boolean, boolean>;
    availablePartTypes: import('vue').ComputedRef<string[]>;
    groupedPartsByType: import('vue').ComputedRef<{
        type: string;
        description: string;
        typeData: TypeData;
        parts: PartData[];
    }[]>;
    handleAddClick: (path: string, isParentSelection?: boolean) => void;
    handleCategoryTabClick: (category: "common" | "individual") => void;
    handleTypeTabClick: (type: string | "all" | "selected") => void;
    selectPart: (type: TypeData, part: PartData) => void;
    getPartPreviewHtml: (type: TypeData, part: PartData) => string;
    getClickedComponentPreviewHtml: () => string;
    confirmAddPart: (position: "before" | "after") => void;
    cancelAdd: () => void;
};
//# sourceMappingURL=useAddMode.d.ts.map