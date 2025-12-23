declare function getData(path?: string): any;
declare function setData(path: string | object, value?: any): false | void;
declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    locale?: string;
    page?: string;
    partsCommon?: string;
    partsIndividual?: string;
    imagesCommon?: string;
    imagesIndividual?: string;
    config?: string;
    endpoints?: string;
    enablePartsManager?: boolean;
    enableImagesManager?: boolean;
}>>, {
    getData: typeof getData;
    setData: typeof setData;
    allowDynamicContentInteraction: import('vue').ComputedRef<any>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    locale?: string;
    page?: string;
    partsCommon?: string;
    partsIndividual?: string;
    imagesCommon?: string;
    imagesIndividual?: string;
    config?: string;
    endpoints?: string;
    enablePartsManager?: boolean;
    enableImagesManager?: boolean;
}>>> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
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
//# sourceMappingURL=ZeroCodeEditor.vue.d.ts.map