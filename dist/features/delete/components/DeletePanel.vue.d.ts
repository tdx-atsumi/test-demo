import { ComponentData } from '../../../types';

declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    deleteConfirmComponent: ComponentData | null;
    currentMode: "edit" | "add" | "reorder" | "delete";
    canSelectParent: boolean;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    cancel: () => void;
    "select-parent": () => void;
    confirm: () => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    deleteConfirmComponent: ComponentData | null;
    currentMode: "edit" | "add" | "reorder" | "delete";
    canSelectParent: boolean;
}>>> & Readonly<{
    onCancel?: (() => any) | undefined;
    "onSelect-parent"?: (() => any) | undefined;
    onConfirm?: (() => any) | undefined;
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
//# sourceMappingURL=DeletePanel.vue.d.ts.map