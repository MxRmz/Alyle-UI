import { OnInit } from '@angular/core';
import { StyleRenderer } from '@alyle/ui';
import { BooleanInput } from '@angular/cdk/coercion';
import * as i0 from "@angular/core";
export declare class LyDivider implements OnInit {
    readonly sRenderer: StyleRenderer;
    static readonly и = "LyDivider";
    private _inset;
    /** Add indentation (72px) */
    set inset(val: BooleanInput);
    get inset(): BooleanInput;
    [0x1]: string;
    constructor(sRenderer: StyleRenderer);
    ngOnInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<LyDivider, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<LyDivider, "ly-divider", never, { "inset": { "alias": "inset"; "required": false; }; }, {}, never, never, false, never>;
}
