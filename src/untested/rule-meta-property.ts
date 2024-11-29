/**                                                                       @about
@targ: MetaProperty interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** MetaProperty interface
**Signature:**

```typescript
export interface MetaProperty extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property | Modifiers | Type                        | Description |
| -------- | --------- | --------------------------- | ----------- |
| meta     |           | Identifier                  |             |
| property |           | Identifier                  |             |
| type     |           | AST_NODE_TYPES.MetaProperty |             |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleMetaProperty = createNewRule({
  id: 'meta-property',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    MetaProperty(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleMetaProperty;
