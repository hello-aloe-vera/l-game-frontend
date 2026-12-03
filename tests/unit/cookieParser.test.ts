import cookieParser from '../../src/cookieParser';

describe('cookieParser', () => {
    test('reads username and pass from the cookie string', () => {
        expect(cookieParser('username=bob; pass=secret')).toEqual({ user: 'bob', pass: 'secret' });
    });

    test('returns empty strings when the cookie is empty', () => {
        expect(cookieParser('')).toEqual({ user: '', pass: '' });
    });

    test('ignores unrelated cookies', () => {
        expect(cookieParser('theme=dark; username=alice; other=1')).toEqual({ user: 'alice', pass: '' });
    });
});
