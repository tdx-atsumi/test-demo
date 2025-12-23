import { Ref } from 'vue';
import { ZeroCodeData } from '../../../types';

export declare function useReorderMode(cmsData: ZeroCodeData, previewArea: Ref<HTMLElement | null>): {
    reorderSourcePath: Ref<string, string>;
    handleReorderClick: (path: string) => void;
    canReorderWith: (sourcePath: string, targetPath: string) => boolean;
    cancelReorder: () => void;
};
//# sourceMappingURL=useReorderMode.d.ts.map