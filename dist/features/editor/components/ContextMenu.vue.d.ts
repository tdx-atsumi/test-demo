import { EditorMode } from '../composables/useEditorMode';

declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    isVisible: boolean;
    position: {
        x: number;
        y: number;
    };
    currentMode: EditorMode;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: () => void;
    "select-mode": (mode: EditorMode) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    isVisible: boolean;
    position: {
        x: number;
        y: number;
    };
    currentMode: EditorMode;
}>>> & Readonly<{
    onClose?: (() => any) | undefined;
    "onSelect-mode"?: ((mode: EditorMode) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export default _default;
type __VLS_NonUndefinedable<T> = T extends undefined ? never : T;
type __VLS_TypePropsToRuntimeProps<T> = {
    [K in keyof T]-?: {} extends Pick<T, K> ? {
        type: import('vue').PropType<__VLS_NonUndefinedable<T[K]>>;
    } : {
        type: import('vue').PropType<T[K]>;
        required: true;
    };
};
//# sourceMappingURL=ContextMenu.vue.d.ts.map