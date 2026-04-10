import {jwtDecode} from 'jwt-decode';

export function isExpired(token: string | undefined | null, bufferSeconds = 0): boolean {
    if (!token) return true;

    try {
        const { exp } = jwtDecode<{ exp?: number }>(token);

        if (exp === undefined) return false;

        const nowInSeconds = Math.floor(Date.now() / 1000);
        return exp - bufferSeconds <= nowInSeconds;
    } catch {
        return true;
    }
}