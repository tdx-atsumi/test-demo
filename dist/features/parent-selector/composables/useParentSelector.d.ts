import { Ref } from 'vue';
import { ZeroCodeData, ComponentData } from '../../../types';
import { EditorMode } from '../../editor/composables/useEditorMode';

export declare function useParentSelector(cmsData: ZeroCodeData, previewArea: Ref<HTMLElement | null>, currentMode: Ref<EditorMode>, currentSelectedPath: Ref<string | null>, handleEditClick: (path: string, component: ComponentData) => void, handleAddClick: (path: string, isParentSelection?: boolean) => void, handleReorderClick: (path: string) => void, handleDeleteClick: (path: string, component: ComponentData) => void, reorderSourcePath: Ref<string>): {
    parentPath: import('vue').ComputedRef<string | null>;
    canSelectParent: import('vue').ComputedRef<boolean>;
    selectParentElement: () => void;
};
//# sourceMappingURL=useParentSelector.d.ts.map