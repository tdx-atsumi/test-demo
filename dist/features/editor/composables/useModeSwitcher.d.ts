import { Ref } from 'vue';
import { EditorMode } from './useEditorMode';

export declare function useModeSwitcher(previewArea: Ref<HTMLElement | null>, currentMode: Ref<EditorMode>, switchModeBase: (mode: EditorMode) => void, editingComponentPath: Ref<string>, addTargetPath: Ref<string | null>, reorderSourcePath: Ref<string>, deleteConfirmPath: Ref<string>, editingComponent: Ref<any>, addSelectedType: Ref<any>, addSelectedPart: Ref<any>, addPartCategory: Ref<'common' | 'individual'>, addTypeTab: Ref<string | null>, cancelDelete: () => void): {
    switchMode: (mode: EditorMode) => void;
};
//# sourceMappingURL=useModeSwitcher.d.ts.map