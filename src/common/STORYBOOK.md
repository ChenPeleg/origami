# Storybook Stories for Common Components

This document provides an overview of the Storybook stories created for all components in the `src/common` folder.

## Setup

Storybook has been configured with:
- **Package**: `@storybook/react-vite` v10.3.6
- **Addons**: chromatic, vitest, a11y, docs, onboarding
- **Config Files**: `.storybook/main.ts` and `.storybook/preview.ts`
- **Styles**: Tailwind CSS imported in preview

## Commands

```bash
# Start Storybook development server
npm run storybook

# Build Storybook for production
npm run build-storybook
```

Storybook will be available at: http://localhost:6006

## Created Stories

### AppInput (`src/common/AppInput/AppInput.stories.tsx`)

Basic text input component with customizable styling.

**Stories:**
- `Default`: Basic input with placeholder
- `WithValue`: Input with pre-filled value
- `Disabled`: Disabled input state
- `Email`: Email input type
- `Password`: Password input type
- `Number`: Number input type
- `CustomClassName`: Custom styled input with purple theme

The other components have stories beside their source, as `<Component>.stories.tsx`.

## Documentation Features

All stories include:
- **Autodocs**: Automatically generated documentation from component props
- **Interactive Controls**: Storybook controls panel for testing different props
- **Accessibility Testing**: Using `@storybook/addon-a11y`
- **Layout**: Centered layout for better visualization

## Styling

All components use Tailwind CSS v4 for styling with:
- Consistent border radius (`rounded-lg`)
- Focus states with ring effects
- Disabled states with reduced opacity
- Right-to-left (RTL) text support for Hebrew content

## Testing

Stories can be tested using:
- Visual inspection in Storybook UI
- Accessibility tests via a11y addon
- Interaction tests (future enhancement with `@storybook/addon-interactions`)
- Component testing with Vitest via `@storybook/addon-vitest`

## Next Steps

Consider adding:
1. Interaction tests for user flows
2. Visual regression testing with Chromatic
3. Additional edge cases and error states
4. Dark mode variants

