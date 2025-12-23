import { Ref } from 'vue';
import { ZeroCodeData, ComponentData } from '../../../types';

export declare function useDeleteMode(cmsData: ZeroCodeData, previewArea: Ref<HTMLElement | null>, switchModeBase: (mode: 'add' | 'edit' | 'reorder' | 'delete') => void, nextTick: (fn: () => void) => void): {
    deleteConfirmComponent: Ref<{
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
    deleteConfirmPath: Ref<string, string>;
    handleDeleteClick: (path: string, component: ComponentData) => void;
    confirmDelete: () => void;
    cancelDelete: () => void;
};
//# sourceMappingURL=useDeleteMode.d.ts.map