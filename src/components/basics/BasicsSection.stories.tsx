import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppProvidersDecorator } from '../../../.storybook/decorators/AppProvidersDecorator';
import { BASES, FOLDS } from '../../content/basics';
import { BasicsSection } from './BasicsSection';

const meta = {
    title: 'Components/Basics/BasicsSection',
    component: BasicsSection,
    decorators: [AppProvidersDecorator],
    parameters: { layout: 'fullscreen', route: '/basics' },
    tags: ['autodocs'],
    args: {
        title: 'Types of folds',
        description: 'The moves that every model is made of.',
        guides: FOLDS,
    },
} satisfies Meta<typeof BasicsSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Folds: Story = {};
export const Bases: Story = {
    args: {
        title: 'Bases',
        description: 'Starting shapes that many models share.',
        guides: BASES,
    },
};
