import { OnDestroy, OnInit, AfterViewInit } from '@angular/core';
import { _LyCropperAreaBase, _LyImageCropperBase } from './_image-cropper-base';
import * as i0 from "@angular/core";
/**
 * @dynamic
 */
export declare class LyCropperAreaBase extends _LyCropperAreaBase implements OnDestroy {
    static ɵfac: i0.ɵɵFactoryDeclaration<LyCropperAreaBase, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<LyCropperAreaBase, "ly-cropper-area-base", ["lyCropperAreaBase"], {}, {}, never, never, true, never>;
}
export declare class LyImageCropperBase extends _LyImageCropperBase implements OnInit, AfterViewInit, OnDestroy {
    areaGridActiveCssClass: string;
    static ɵfac: i0.ɵɵFactoryDeclaration<LyImageCropperBase, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<LyImageCropperBase, "ly-img-cropper-base, ly-image-cropper-base", ["lyImageCropperBase"], {}, {}, never, ["*"], true, never>;
}
