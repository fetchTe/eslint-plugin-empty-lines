<!-- AUTO GENERATED via src/tested/rule-program.ts -->
## `program`

#### Description
This rule limits the number of consecutive empty lines allowed within a `Program`.Note, this rule targets the entire program, well rather, the entire file.

#### Options
- `max`
  - Default: `1`
  - The maximum number of consecutive empty lines allowed
- `whiteSpaceIsEmpty`
  - Default: `false`
  - If lines containing only whitespace should be treated as empty

#### Scope
```
Program
```

#### 🟢 Pass
```js
/* eslint empty-lines/program: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const inMyHeadAWaltzPlays = () => {
  const tune = new TestThatTune();
  const danceSteps = [];
  tune.toggle();
  // Fill the dance steps array using the for loop
  for (let i = 0; i < 10; i++) {
    danceSteps.push(tune.getDanceMove(i));
  }
  function testFunction() {
    return Math.random() > 0.5 ? 'graceful' : 'elegant';
  }
  const danceStyle = testFunction();
  // Add dance mood based on conditions
  let mood = '';
  if (tune.play) {
    mood = 'joyfully';
  } else if (testFunction() && tune.play) {
    mood = 'enthusiastically';
  }
  if (!tune.play) {
    mood = 'pensively';
  }
  // Add dance venue based on switch
  let venue = '';
  switch (true) {
  case true:
    venue = 'in the grand ballroom';
    break;
  default:
    venue = 'under the stars';
    break;
  }
  const dancers = Math.floor(Math.random() * 4) + 1;
  let partnership = '';
  switch (dancers) {
  case 1:
    partnership = 'solo';
    break;
  case 2:
    partnership = 'as a couple';
    break;
  default:
    partnership = 'in a group';
    break;
  }
  let finalPerformance = '';
  try {
    finalPerformance = 'The ';
    finalPerformance += danceStyle
    finalPerformance += ' waltz unfolds ';
    finalPerformance += mood + ' ';
    finalPerformance += venue + ' ';
    finalPerformance += partnership + ' ';
  } catch (err) {
    console.error(err);
    finalPerformance = 'The music plays on';
  } finally {
    console.log('The dance concludes');
  }
  // Create a crescendo effect
  let intensity = '';
  let counter = 0;
  while (counter < 5) {
    intensity += '♪';
    counter++;
  }
  return [finalPerformance, intensity, ['(', danceSteps.join(' → '), ')'].join('')].join(' ');
};
```

#### 🔴 Fail
```js
/* eslint empty-lines/program: ["warn", [{"max":0,"whiteSpaceIsEmpty":true}]] */
const inMyHeadAWaltzPlays = () => {
  const tune = new TestThatTune();
  const danceSteps = [];
  
  tune.toggle();
  
  // Fill the dance steps array using the for loop
  for (let i = 0; i < 10; i++) {
    danceSteps.push(tune.getDanceMove(i));
  }

  function testFunction() {

    return Math.random() > 0.5 ? 'graceful' : 'elegant';
  }
  
  const danceStyle = testFunction();

  // Add dance mood based on conditions
  let mood = '';
  if (tune.play) {

    mood = 'joyfully';
  } else if (testFunction() && tune.play) {

    mood = 'enthusiastically';
  }
  if (!tune.play) {
    mood = 'pensively';
  }

  // Add dance venue based on switch
  let venue = '';
  switch (true) {
  case true:
    venue = 'in the grand ballroom';

    break;
  default:
    venue = 'under the stars';
    break;
  }

  const dancers = Math.floor(Math.random() * 4) + 1;
  let partnership = '';
  switch (dancers) {
  case 1:
    partnership = 'solo';
    break;

  case 2:
    partnership = 'as a couple';
    break;

  default:

    partnership = 'in a group';

    break;
  }


  let finalPerformance = '';
  try {
    finalPerformance = 'The ';
    finalPerformance += danceStyle
    finalPerformance += ' waltz unfolds ';
    finalPerformance += mood + ' ';
    finalPerformance += venue + ' ';


    finalPerformance += partnership + ' ';
  } catch (err) {
    console.error(err);
    finalPerformance = 'The music plays on';
  } finally {
    console.log('The dance concludes');
  }


  // Create a crescendo effect
  let intensity = '';
  let counter = 0;
  while (counter < 5) {
    intensity += '♪';
    counter++;
  }


  return [finalPerformance, intensity, ['(', danceSteps.join(' → '), ')'].join('')].join(' ');
};
```

#### AST Spec Signature (typescript-eslint)

**Full Name:** Program interface
**Signature:**

```typescript
export interface Program extends NodeOrTokenData 
```
**Extends:** NodeOrTokenData

**Properties:**

| Property   | Modifiers | Type                   | Description |
| ---------- | --------- | ---------------------- | ----------- |
| body       |           | ProgramStatement       |             |
| comments   |           | Comment \| `undefined`   |             |
| sourceType |           | `module` \| `script`   |             |
| tokens     |           | Token \| `undefined`     |             |
| type       |           | AST_NODE_TYPES.Program |             |

<br/><br/><br/>