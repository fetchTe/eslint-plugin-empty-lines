/**                                                                       @about
@targ: TSParameterProperty interface
@docs:
#### AST Spec Signature (typescript-eslint)

**Full Name:** TSParameterProperty interface
**Signature:**

```typescript
export interface TSParameterProperty extends BaseNode 
```
**Extends:** BaseNode

**Properties:**

| Property      | Modifiers | Type                               | Description |  |
| ------------- | --------- | ---------------------------------- | ----------- |  |
| accessibility |           | Accessibility \| undefined         |             |  |
| decorators    |           | Decorator                          |             |  |
| override      |           | boolean                            |             |  |
| parameter     |           | AssignmentPattern \| BindingName   | RestElement |  |
| readonly      |           | boolean                            |             |  |
| static        |           | boolean                            |             |  |
| type          |           | AST_NODE_TYPES.TSParameterProperty |             |  |
***                                                                           */
import {
  checkRule,
  createNewRule,
} from '../rule';

const ruleTSParameterProperty = createNewRule({
  id: 'ts-parameter-property',
}, (context, [opts]) => {
  const processedRanges: number[] = [];
  return {
    TSParameterProperty(node) {
      checkRule(node, context, processedRanges, opts);
    },
  };
});

export default ruleTSParameterProperty;
