# Form Save Plugin

Simple Plugin to  auto save and restore Input field in Angular

Used ViewChildren to get the QueryList of elements or directives from the view DOM. Any time a child element is added, removed, or moved, the query list will be updated, and the changes observable of the query list will emit a new value.

Save directive has the method to save the value inside the view DOM Input field to a JSON.

All these fields are restored on click of a button.


## Usage (v2, Angular 22+)

```ts
import { SaveDirective } from 'form-save-plugin'; // standalone; SaveModule is still exported

@Component({ imports: [SaveDirective], template: `<input saveField="1" userKey="k1" interval="10" (onSave)="log($event)">` })
```

## Build

```bash
npm install
npm run build   # outputs the package to dist/; publish with `npm publish dist`
```

Version 2.0.0 drops support for Angular 4. The old toolchain had unpatched security vulnerabilities.
