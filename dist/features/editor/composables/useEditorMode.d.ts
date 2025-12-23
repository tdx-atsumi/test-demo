export type EditorMode = 'edit' | 'add' | 'reorder' | 'delete';
export declare function useEditorMode(): {
    currentMode: import('vue').Ref<EditorMode, EditorMode>;
    switchMode: (mode: EditorMode) => void;
    allowDynamicContentInteraction: import('vue').Ref<boolean, boolean>;
};
//# sourceMappingURL=useEditorMode.d.ts.map