import { Ref } from 'vue';
import { ZeroCodeData, ComponentData } from '../../../types';
import { EditorMode } from './useEditorMode';

export declare function useClickHandlers(cmsData: ZeroCodeData, previewArea: Ref<HTMLElement | null>, currentMode: Ref<EditorMode>, editingComponentPath: Ref<string>, addTargetPath: Ref<string | null>, reorderSourcePath: Ref<string>, deleteConfirmPath: Ref<string>, handleEditClick: (path: string, component: ComponentData) => void, handleAddClick: (path: string) => void, handleReorderClick: (path: string) => void, handleDeleteClick: (path: string, component: ComponentData) => void, canReorderWith: (sourcePath: string, targetPath: string) => boolean, switchMode: (mode: EditorMode) => void, allowDynamicContentInteraction: Ref<boolean>): {
    setupClickHandlers: () => void;
    cleanupEventListeners: () => void;
};
//# sourceMappingURL=useClickHandlers.d.ts.map