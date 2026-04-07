import { Renderer2, ElementRef, OnInit, OnDestroy, OnChanges } from '@angular/core';
import * as i0 from "@angular/core";
export declare class LyTick implements OnChanges, OnInit, OnDestroy {
    private _renderer;
    private _el;
    _slider?: any;
    /** @docs-private */
    readonly classes: any;
    private _tickActiveClass?;
    value: number;
    constructor(_renderer: Renderer2, _el: ElementRef, _slider?: any);
    ngOnChanges(): void;
    ngOnInit(): void;
    private _updateTick;
    ngOnDestroy(): void;
    _getHostElement(): any;
    static ɵfac: i0.ɵɵFactoryDeclaration<LyTick, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<LyTick, "ly-tick", never, { "value": { "alias": "value"; "required": false; }; }, {}, never, never, false, never>;
}
