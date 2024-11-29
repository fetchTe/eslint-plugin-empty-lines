/**                                                                       @about
@targ: TSAbstractAccessorProperty type
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSAbstractAccessorProperty type
**Signature:**

```typescript
export type TSAbstractAccessorProperty = TSAbstractAccessorPropertyComputedName | TSAbstractAccessorPropertyNonComputedName;
```
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSAbstractAccessorProperty = createNewRule({
  id: 'ts-abstract-accessor-property',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSAbstractAccessorProperty(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSAbstractAccessorProperty;
