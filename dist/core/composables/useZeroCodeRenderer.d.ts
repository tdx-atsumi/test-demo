import { ZeroCodeData, ComponentData, PartData } from '../../types';

export declare function useZeroCodeRenderer(cmsData: ZeroCodeData, enableEditorAttributes?: boolean): {
    fullPageHtml: import('vue').ComputedRef<string>;
    renderComponentToHtml: (component: ComponentData, path?: string, processedPaths?: Set<string>) => string;
    findPart: (partId: string) => PartData | null;
};
//# sourceMappingURL=useZeroCodeRenderer.d.ts.map