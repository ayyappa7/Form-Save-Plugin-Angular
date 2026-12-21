import {NgModule} from '@angular/core';
import {SaveDirective} from './src';

/** Kept for apps that import the NgModule; SaveDirective is also standalone. */
@NgModule({
    imports: [SaveDirective],
    exports: [SaveDirective]
})
export class SaveModule {
}
