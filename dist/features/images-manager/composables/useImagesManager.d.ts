import { ZeroCodeData, ImageData } from '../../../types';

export declare function useImagesManager(cmsData: ZeroCodeData): {
    reorderSourceImage: import('vue').Ref<string | null, string | null>;
    handleReorderClick: (imageId: string) => void;
    cancelReorder: () => void;
    activeCategory: import('vue').Ref<"common" | "individual", "common" | "individual">;
    selectedImage: import('vue').Ref<{
        id: string;
        name: string;
        url: string;
        mimeType?: string | undefined;
        needsUpload?: boolean | undefined;
    } | null, ImageData | {
        id: string;
        name: string;
        url: string;
        mimeType?: string | undefined;
        needsUpload?: boolean | undefined;
    } | null>;
    editingImage: import('vue').Ref<{
        id: string;
        name: string;
        url: string;
        mimeType?: string | undefined;
        needsUpload?: boolean | undefined;
    } | null, ImageData | {
        id: string;
        name: string;
        url: string;
        mimeType?: string | undefined;
        needsUpload?: boolean | undefined;
    } | null>;
    isCreatingNew: import('vue').Ref<boolean, boolean>;
    currentImages: import('vue').ComputedRef<ImageData[]>;
    selectImage: (image: ImageData) => void;
    addImage: (file: File) => Promise<ImageData>;
    deleteImage: (imageId: string) => void;
    startEditing: (image: ImageData) => void;
    saveImage: () => void;
    cancelEditing: () => void;
    checkImageUsage: (imageId: string) => Array<{
        path: string;
        component: any;
        fieldName: string;
    }>;
};
//# sourceMappingURL=useImagesManager.d.ts.map