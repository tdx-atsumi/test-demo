type ViewModeType = 'preview' | 'manage';
declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    isOpen: boolean;
    viewMode: ViewModeType;
    mode?: "toolbar" | "dev-tabs";
    allowDynamicContentInteraction?: boolean;
    devRightPadding?: boolean;
    enableContextMenu?: boolean;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: () => void;
    "toggle-dynamic-content": (enabled: boolean) => void;
    "toggle-dev-padding": (enabled: boolean) => void;
    "toggle-context-menu": (enabled: boolean) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    isOpen: boolean;
    viewMode: ViewModeType;
    mode?: "toolbar" | "dev-tabs";
    allowDynamicContentInteraction?: boolean;
    devRightPadding?: boolean;
    enableContextMenu?: boolean;
}>>> & Readonly<{
    onClose?: (() => any) | undefined;
    "onToggle-dynamic-content"?: ((enabled: boolean) => any) | undefined;
    "onToggle-dev-padding"?: ((enabled: boolean) => any) | undefined;
    "onToggle-context-menu"?: ((enabled: boolean) => any) | undefined;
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
//# sourceMappingURL=SettingsPanel.vue.d.ts.map