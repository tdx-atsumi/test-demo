import { Ref } from 'vue';
import { EditorMode } from './useEditorMode';

export declare function useContextMenu(previewArea: Ref<HTMLElement | null>, enabled: Ref<boolean>, switchMode: (mode: EditorMode) => void): {
    isVisible: Ref<boolean, boolean>;
    position: Ref<{
        x: number;
        y: number;
    }, {
        x: number;
        y: number;
    } | {
        x: number;
        y: number;
    }>;
    handleModeSelect: (mode: EditorMode) => void;
    closeMenu: () => void;
    setupContextMenu: () => void;
    cleanupContextMenu: () => void;
};
//# sourceMappingURL=useContextMenu.d.ts.map