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
const thePlug = plugin.rules['jsx-spread-attribute'] as never;


ruleTester.run('jsx-spread-attribute', thePlug, {
  valid: [
    {
      options: [{ max: 0 }],
      code: `
      const props = { id: 'unique', className: 'container' };
      const Component = () => (
        <div {...props} />
      );
      `,
    },
    {
      options: [{ max: 0, isWhiteSpaceEmpty: false }],
      code: `
      const spreadProps = { type: 'button', disabled: true };
      const Button = () => (
        <button 
          
          {...spreadProps}>
          Click me
        </button>
      );
      `,
    },
    {
      options: [{ max: 1, isWhiteSpaceEmpty: true }],
      code: `
      const spreadProps = { type: 'button', disabled: true };
      const Button = () => (
        <button 
          
          {...spreadProps}>
          Click me
        </button>
      );
      `,
    },
    {
      options: [{ max: 1, isWhiteSpaceEmpty: false }],
      code: `
      const spreadProps = { type: 'button', disabled: true };
      const Button = () => (
        <button 

          {...spreadProps}>
          Click me
        </button>
      );
      `,
    },
    {
      options: [{ max: 2 }],
      code: `
      const attributes = { 'aria-label': 'label', tabIndex: 0 };
      const Element = () => (
        <span 


          {...attributes}


        >
          Accessible content
        </span>
      );
      `,
    },
    {
      options: [{ max: 1 }],
      code: `
      const styles = { color: 'red', fontWeight: 'bold' };
      const StyledDiv = () => (
        <div

          {...styles}>
          Styled Content
        </div>
      );
      `,
    },
  ],


  invalid: [
    {
      options: [{ max: 0, inline: true }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const spreadProps = { role: 'navigation', 'aria-label': 'main menu' };
      const NotSureWhyYouWouldWriteThis = () => (
        <nav 
          {

            ...spreadProps

          }>
          Menu
        </nav>
      );
      `,
      output: `
      const spreadProps = { role: 'navigation', 'aria-label': 'main menu' };
      const NotSureWhyYouWouldWriteThis = () => (
        <nav 
          { ...spreadProps }>
          Menu
        </nav>
      );
      `,
    },

    {
      options: [{ max: 0, inline: true }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
      ],
      code: `
      const attributes = { 'aria-hidden': 'true', role: 'presentation' };
      const LittleCleanUp = () => (
        <svg

          { ...attributes

          }>
          {/* 

          SVG Content

          */}
        </svg>
      );
      `,
      output: `
      const attributes = { 'aria-hidden': 'true', role: 'presentation' };
      const LittleCleanUp = () => (
        <svg

          { ...attributes }>
          {/* 

          SVG Content

          */}
        </svg>
      );
      `,
    },


    {
      options: [{ max: 0, inline: true }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
      ],
      code: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          {


   ...handlers}>
          Clickable Button
        </button>
      );
      `,
      output: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          { ...handlers}>
          Clickable Button
        </button>
      );
      `,
    },

    {
      options: [{ max: 0, inline: true }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
      ],
      code: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          {


                                                               ...handlers}>
          Clickable Button
        </button>
      );
      `,
      output: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          { ...handlers}>
          Clickable Button
        </button>
      );
      `,
    },

    {
      options: [{ max: 0, inline: true }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 2, max: 0 },
        },
      ],
      code: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          {


...handlers}>
          Clickable Button
        </button>
      );
      `,
      output: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          { ...handlers}>
          Clickable Button
        </button>
      );
      `,
    },

    {
      options: [{ max: 0, inline: true }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 4, max: 0 },
        },
      ],
      code: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          {



                                                                      ...handlers




}>
          Clickable Button
        </button>
      );
      `,
      output: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          { ...handlers }>
          Clickable Button
        </button>
      );
      `,
    },

    {
      options: [{ max: 0, inline: '' }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 1, max: 0 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 4, max: 0 },
        },
      ],
      code: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          {



                                                                      ...

                                                                      handlers




}>
          Clickable Button
        </button>
      );
      `,
      output: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          {...handlers}>
          Clickable Button
        </button>
      );
      `,
    },

    {
      options: [{ max: 1, inline: '' }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 1 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 4, max: 1 },
        },
      ],
      code: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          {



                                                                      ...handlers




}>
          Clickable Button
        </button>
      );
      `,
      output: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          {
                                                                      ...handlers
}>
          Clickable Button
        </button>
      );
      `,
    },

    {
      options: [{ max: 2, inline: '' }],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 2 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 4, max: 2 },
        },
      ],
      code: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          {



                                                                      ...handlers




}>
          Clickable Button
        </button>
      );
      `,
      output: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          {

                                                                      ...handlers

}>
          Clickable Button
        </button>
      );
      `,
    },

    {
      options: [{ max: 1}],
      errors: [
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 3, max: 1 },
        },
        {
          messageId: 'tooManyEmptyLines',
          data: { count: 4, max: 1 },
        },
      ],
      code: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          {



                                                                      ...handlers




}>
          Clickable Button
        </button>
      );
      `,
      output: `
      const handlers = { onClick: handleClick, onMouseOver: handleHover };
      const ButtonMyButton = () => (
        <button

          {

                                                                      ...handlers

}>
          Clickable Button
        </button>
      );
      `,
    },

  ],


});


