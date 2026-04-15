import {Injectable} from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-oauth2';
import { AuthService } from '../auth.service';

@Injectable()
export class OAuthStrategy extends PassportStrategy(Strategy, 'oauth') {
    constructor(
        private readonly authService : AuthService,
    ){
        super({
            authorizationURL: '',
            tokenURL: '',
            clientID: '',
            clientSecret: '',
            callbackURL: '',
        });
    }
    async validate(
        accessToken: string,
        refreshToken: string,
        profile: any,
    ) : Promise<any>{
        const user = await this.authService.validateOAuthLogin(profile);
        return user;
    }
}