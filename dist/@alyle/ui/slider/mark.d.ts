import { Renderer2, ElementRef, OnInit, OnDestroy } from '@angular/core';
import { LyTick } from './tick';
import * as i0 from "@angular/core";
export declare class LyMark implements OnInit, OnDestroy {
    private _renderer;
    private _el;
    _slider?: any;
    /** @docs-private */
    readonly classes: any;
    private _markActiveClass?;
    _tick: LyTick;
    value: number;
    constructor(_renderer: Renderer2, _el: ElementRef, _slider?: any);
    ngOnInit(): void;
    private _updateMark;
    ngOnDestroy(): void;
    private _getHostElement;
    static ɵfac: i0.ɵɵFactoryDeclaration<LyMark, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<LyMark, "ly-mark", never, { "value": { "alias": "value"; "required": false; }; }, {}, never, ["*"], false, never>;
}
