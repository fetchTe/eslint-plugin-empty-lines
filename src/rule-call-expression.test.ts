import {
  MID_DEFAULT,
  MID_INLINE_HARD,
  MID_INLINE_SOFT,
} from './rule';
import {
  RuleTester,
} from 'eslint';
import plugin from './index';

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: 2024,
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
});



// stops silly ts from complainin'
const thePlug = plugin.rules['call-expression'] as never;

ruleTester.run('call-expression', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `
function add(a, b) {
    return a + b;
}
let sum = add(5, 3);
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
const addin = (a, b) => a + b;

let sum = addin(5,

3);
      `,
    },
    {
      options: [{ max: 0 }],
      code: `
      const numbers = [1, 2, 3];
      const squared = numbers.map(num => num * num);
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
      const data = ['a', 'b', 'c'];
      const transformed = data.map(item => (
        
        item.toUpperCase()
      ));
      `,
    },
    {
      options: [{ max: 2 }],
      code: `
      const values = [10, 20, 30];
      const results = values.filter(value => {
        
        return value > 15;

        
      });
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
      function processStrings(strings) {
        return strings.flatMap(string => string.split('').reverse());
      }
      `,
    },
  ],

  invalid: [
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const tofu = (i) => i + '. so kool.';
      tofu(

        'this is a call expression'

      );
      `,
      output: `
      const tofu = (i) => i + '. so kool.';
      tofu(
        'this is a call expression'
      );
      `,
    },

    {
      options: [{ max: 0, inline: true }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
const addin = (a, b) => a + b;

const sumin = addin(5,

3);
      `,
      output: `
const addin = (a, b) => a + b;

const sumin = addin(5, 3);
      `,
    },

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const items = [2, 4, 6];
      const doubledTroubled = items.map(item => (

        item * 2
      ));
      `,
      output: `
      const items = [2, 4, 6];
      const doubledTroubled = items.map(item => (
        item * 2
      ));
      `,
    },
    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
      const words = ['hello', 'world'];
      const expressionInOneCall = words.map(word => (
        word.split('').reverse().join('')


      ));
      `,
      output: `
      const words = ['hello', 'world'];
      const expressionInOneCall = words.map(word => (
        word.split('').reverse().join('')

      ));
      `,
    },
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const words = ['hello', 'world'];
      const callMeNever = words.map(word =>

      (

        word.split('').reverse().join('')

      )

      );
      `,
      output: `
      const words = ['hello', 'world'];
      const callMeNever = words.map(word =>
      (
        word.split('').reverse().join('')
      )
      );
      `,
    },

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const nums = [10, 20, 30];
      const doubled = nums.map(num =>

        (

        num

        *

        2
      )

      );
      `,
      output: `
      const nums = [10, 20, 30];
      const doubled = nums.map(num =>
        (
        num
        *
        2
      )
      );
      `,
    },
  ],
});


ruleTester.run('call-expression', thePlug, {
  valid: [
    {
      options: [{ max: 0, inline: true}],
      code: `
      const numbers = [1, 2, 3];
      const squared = numbers.map(num => num * num);
      `,
    },
    {
      options: [{ max: 1, inline: true}],
      code: `
      const data = ['a', 'b', 'c'];
      const transformed = data.map(item => (
        
        item.toUpperCase()
      ));
      `,
    },
    {
      options: [{ max: 2, inline: true}],
      code: `
      const values = [10, 20, 30];
      const results = values.filter(value => {

        return value > 15;

      });
      `,
    },
    {
      options: [{ max: 1, inline: true}],
      code: `
      function processStrings(strings) {
        return strings.flatMap(string => string.split('').reverse());
      }
      `,
    },
  ],

  invalid: [
    {
      options: [{ max: 1, inline: true}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
      const words = ['hello', 'world'];
      const expressionInOneCall = words.map(word => (
        word.split('').reverse().join('')


      ));
      `,
      output: `
      const words = ['hello', 'world'];
      const expressionInOneCall = words.map(word => (
        word.split('').reverse().join('')
      ));
      `,
    },


    {
      options: [{ max: 0, inline: true}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const items = [2, 4, 6];
      const doubledTroubled = items.map(item => (
        item 

        * 2
      ));
      `,
      output: `
      const items = [2, 4, 6];
      const doubledTroubled = items.map(item => (
        item * 2
      ));
      `,
    },


    {
      options: [{ max: 0, inline: true}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const words = ['hello', 'world'];
      const callMeNever = words.map(word =>

      (

        word.split('').reverse().join('')

      )

      );
      `,
      output: `
      const words = ['hello', 'world'];
      const callMeNever = words.map(word => ( word.split('').reverse().join('') ) );
      `,
    },

    {
      options: [{ max: 0, inline: true}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const nums = [10, 20, 30];
      const doubled = nums.map(num =>

        (

        num

        *

        2
      )

      );
      `,
      output: `
      const nums = [10, 20, 30];
      const doubled = nums.map(num => ( num * 2
      ) );
      `,
    },

    {
      options: [{ max: 0, inline: true}],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const nums = [10, 20, 30];
      const doubled = nums.map(num =>

        (

        num

        *

        2

      )

      );
      `,
      output: `
      const nums = [10, 20, 30];
      const doubled = nums.map(num => ( num * 2 ) );
      `,
    },


  ],
});



// jsx test
ruleTester.run('call-expression', thePlug, {

  valid: [
    {
      options: [{ max: 0}],
      code: `
      const fruits = ['apple', 'banana', 'cherry'];
      const FruitList = () => (
        <ul>
          {fruits.map(fruit => <li>{fruit}</li>)}
        </ul>
      );
      `,
    },
    {
      options: [{ max: 1}],
      code: `
      const numbers = [1, 2, 3];
      const NumberList = () => (
        <ol>
          {numbers.map(num => (

            <li>{num}</li>
          ))}
        </ol>
      );
      `,
    },
    {
      options: [{ max: 2 }],
      code: `
      const tasks = ['read', 'write', 'code'];
      const TaskList = () => (
        <ul>
          {tasks.map(task => (
            
            <li>
              {task}
            </li>
            
          ))}
        </ul>
      );
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
      const animals = ['cat', 'dog', 'bird'];
      const AnimalList = () => (
        <ul>
          {animals.map(animal => (
            <li>
              {animal.toUpperCase()}
            </li>
          ))}
        </ul>
      );
      `,
    },
  ],

  invalid: [
    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const foods = ['pizza', 'burger', 'pasta'];
      const FoodList = () => (
        <ul>
          {foods.map(food => (

            <li>{food}</li>

          ))}
        </ul>
      );
      `,
      output: `
      const foods = ['pizza', 'burger', 'pasta'];
      const FoodList = () => (
        <ul>
          {foods.map(food => (
            <li>{food}</li>
          ))}
        </ul>
      );
      `,
    },


    {
      options: [{ max: 1 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 2, max: 1 },
        },
      ],
      code: `
      const drinks = ['water', 'tea', 'coffee'];
      const DrinkList = () => (
        <ul>
          {drinks.map(drink => (


            <li>{drink}</li>
          ))}
        </ul>
      );
      `,
      output: `
      const drinks = ['water', 'tea', 'coffee'];
      const DrinkList = () => (
        <ul>
          {drinks.map(drink => (

            <li>{drink}</li>
          ))}
        </ul>
      );
      `,
    },

    {
      options: [{ max: 0, inline: '    ' }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const cars = ['Aston', 'Mercedes', 'McLaren'];
      const CarList = () => (
        <ul>
          {cars.map(car => (
            <li>

            {car}

            </li>

          ))}
        </ul>
      );
      `,
      output: `
      const cars = ['Aston', 'Mercedes', 'McLaren'];
      const CarList = () => (
        <ul>
          {cars.map(car => (
            <li>    {car}    </li>    ))}
        </ul>
      );
      `,
    },
    {
      options: [{ max: 1, inline: true }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 3, max: 1 },
        },
      ],
      code: `
      const colors = ['red', 'green', 'blue'];
      const ColorList = () => (
        <ul>
          {colors.map(color => (



            
            <li>{color}</li>
          ))}
        </ul>
      );
      `,
      output: `
      const colors = ['red', 'green', 'blue'];
      const ColorList = () => (
        <ul>
          {colors.map(color => (
            
            <li>{color}</li>
          ))}
        </ul>
      );
      `,
    },

    {
      options: [{ max: 0 }],
      errors: [
        {
          messageId: MID_DEFAULT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const plants = ['rose', 'tulip', 'oak'];
      const PlantList = () => (
        <ul>
          {plants.map(plant => (

            <li>{plant}</li>
          ))}
        </ul>
      );
      `,
      output: `
      const plants = ['rose', 'tulip', 'oak'];
      const PlantList = () => (
        <ul>
          {plants.map(plant => (
            <li>{plant}</li>
          ))}
        </ul>
      );
      `,
    },

    {
      options: [{ max: 0, inline: true }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const items = ['pen', 'pencil', 'eraser'];
      const ItemList = () =>

      (
        <ul>
          {items.map(item => 

          (


            <li>{item}</li>

          ))}
        </ul>
      );
      `,
      output: `
      const items = ['pen', 'pencil', 'eraser'];
      const ItemList = () =>

      (
        <ul>
          {items.map(item => ( <li>{item}</li> ))}
        </ul>
      );
      `,
    },

    {
      options: [{ max: 0, inline: true }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const items = ['pen', 'pencil', 'eraser'];
      const ItemList = () =>

      (
        <ul>
          {items.map(item => 

          (


<li>{item}</li>

          ))}
        </ul>
      );
      `,
      output: `
      const items = ['pen', 'pencil', 'eraser'];
      const ItemList = () =>

      (
        <ul>
          {items.map(item => ( <li>{item}</li> ))}
        </ul>
      );
      `,
    },

    {
      options: [{ max: 0, inline: true }],
      errors: [
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 2, max: 0 },
        },
        {
          messageId: MID_INLINE_SOFT,
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const items = ['pen', 'pencil', 'eraser'];
      const ItemList = () =>

      (
        <ul>
          {items.map(item => 

          (


                                                                  <li>{item}</li>

          ))}
        </ul>
      );
      `,
      output: `
      const items = ['pen', 'pencil', 'eraser'];
      const ItemList = () =>

      (
        <ul>
          {items.map(item => ( <li>{item}</li> ))}
        </ul>
      );
      `,
    },


  ],
});
