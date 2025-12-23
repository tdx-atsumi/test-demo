import { ImageData } from '../../../types';

declare const _default: import('vue').DefineComponent<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    isOpen: boolean;
    imagesCommon: ImageData[];
    imagesIndividual: ImageData[];
    currentValue?: string;
}>>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: () => void;
    "update:model-value": (imageId: string | null) => void;
    "add-image": (imageData: ImageData, target: "common" | "individual") => void;
    "delete-image": (imageId: string) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<__VLS_TypePropsToRuntimeProps<{
    isOpen: boolean;
    imagesCommon: ImageData[];
    imagesIndividual: ImageData[];
    currentValue?: string;
}>>> & Readonly<{
    onClose?: (() => any) | undefined;
    "onUpdate:model-value"?: ((imageId: string | null) => any) | undefined;
    "onAdd-image"?: ((imageData: ImageData, target: "common" | "individual") => any) | undefined;
    "onDelete-image"?: ((imageId: string) => any) | undefined;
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
//# sourceMappingURL=ImageSelectModal.vue.d.ts.map