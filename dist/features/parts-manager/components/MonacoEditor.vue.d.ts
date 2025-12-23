declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    modelValue: string;
    language?: string;
    theme?: "vs" | "vs-dark" | "hc-black";
    readOnly?: boolean;
    minimap?: boolean;
    height?: string;
    autoHeight?: boolean;
    maxHeight?: number;
    enableSuggestions?: boolean;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:modelValue": (value: string) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    modelValue: string;
    language?: string;
    theme?: "vs" | "vs-dark" | "hc-black";
    readOnly?: boolean;
    minimap?: boolean;
    height?: string;
    autoHeight?: boolean;
    maxHeight?: number;
    enableSuggestions?: boolean;
}>>> & Readonly<{
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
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
//# sourceMappingURL=MonacoEditor.vue.d.ts.map