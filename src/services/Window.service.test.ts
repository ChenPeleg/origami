import { describe, expect, it, vi } from 'vitest';
import { ServicesResolver } from './provider/ServiceResolverClass.ts';
import { WindowService } from './Window.service.ts';

vi.mock('../config/appConfig.ts', () => ({
    appConfig: {
        environment: 'test',
    },
}));

describe('WindowService', () => {
    it('uses the mock implementation in test mode', () => {
        const windowService = new ServicesResolver([WindowService]).getService(
            WindowService
        );

        expect(windowService.window).not.toBe(window);
        expect(windowService.window.navigator.language).toBe('en-US');
    });

    it('updates the document title through the service', () => {
        const windowService = new ServicesResolver([WindowService]).getService(
            WindowService
        );

        windowService.window.document.title = 'Paper Crane';

        expect(windowService.window.document.title).toBe('Paper Crane');
    });
});
