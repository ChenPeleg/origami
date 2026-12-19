export class WindowMock {
    document: Pick<Document, 'documentElement' | 'title'> = {
        title: '',
        documentElement: {
            lang: '',
            dir: '',
            classList: {
                toggle: () => false,
            },
        } as unknown as HTMLElement,
    };

    navigator: Pick<Navigator, 'language'> = { language: 'en-US' };

    scrollTo(): void {}
}
