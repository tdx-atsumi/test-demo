import { Ref } from 'vue';
import { ZeroCodeData, ComponentData } from '../../../types';

export declare function useEditMode(cmsData: ZeroCodeData, previewArea: Ref<HTMLElement | null>): {
    editingComponent: Ref<{
        [x: string]: any;
        id: string;
        part_id: string;
        slots?: Record<string, ComponentData[] | import('../../..').SlotConfig> | undefined;
    } | null, ComponentData | {
        [x: string]: any;
        id: string;
        part_id: string;
        slots?: Record<string, ComponentData[] | import('../../..').SlotConfig> | undefined;
    } | null>;
    editingComponentIndex: Ref<number, number>;
    editingComponentPath: Ref<string, string>;
    editingAvailableFields: Ref<{
        type: "text" | "textarea" | "radio" | "checkbox" | "boolean" | "rich" | "image" | "select" | "select-multiple";
        fieldName: string;
        groupName?: string | undefined;
        label: string;
        defaultValue?: string | undefined;
        options?: string[] | undefined;
        currentValue: any;
    }[], {
        type: "text" | "textarea" | "radio" | "checkbox" | "boolean" | "rich" | "image" | "select" | "select-multiple";
        fieldName: string;
        groupName?: string;
        label: string;
        defaultValue?: string;
        options?: string[];
        currentValue: any;
    }[] | {
        type: "text" | "textarea" | "radio" | "checkbox" | "boolean" | "rich" | "image" | "select" | "select-multiple";
        fieldName: string;
        groupName?: string | undefined;
        label: string;
        defaultValue?: string | undefined;
        options?: string[] | undefined;
        currentValue: any;
    }[]>;
    handleEditClick: (path: string, component: ComponentData) => void;
    saveFieldEdit: (field: {
        type: "text" | "textarea" | "radio" | "checkbox" | "rich" | "image" | "select" | "select-multiple";
        fieldName: string;
        currentValue: any;
    }) => void;
    closeEditPanel: () => void;
};
//# sourceMappingURL=useEditMode.d.ts.map