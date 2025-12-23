type ModeType = 'edit' | 'add' | 'reorder' | 'delete';
type ViewModeType = 'preview' | 'manage';
declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    currentMode: ModeType;
    viewMode: ViewModeType;
    availableModes?: ModeType[];
    allowDynamicContentInteraction: boolean;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "switch-mode": (mode: ModeType) => void;
    "switch-view-mode": (mode: ViewModeType) => void;
    "open-settings": () => void;
    "toggle-dynamic-content": (enabled: boolean) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    currentMode: ModeType;
    viewMode: ViewModeType;
    availableModes?: ModeType[];
    allowDynamicContentInteraction: boolean;
}>>> & Readonly<{
    "onSwitch-mode"?: ((mode: ModeType) => any) | undefined;
    "onSwitch-view-mode"?: ((mode: ViewModeType) => any) | undefined;
    "onOpen-settings"?: (() => any) | undefined;
    "onToggle-dynamic-content"?: ((enabled: boolean) => any) | undefined;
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
//# sourceMappingURL=Toolbar.vue.d.ts.map