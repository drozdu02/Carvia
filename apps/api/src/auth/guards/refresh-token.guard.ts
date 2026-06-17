import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt/dist/jwt.service";

@Injectable()
export class RefreshTokenGuard implements CanActivate{
    constructor(
        private readonly jwtService: JwtService,
    ){}
    canActivate(context: ExecutionContext): boolean{
        const request = context.switchToHttp().getRequest();
        const refreshToken = request.cookies?.refresh_token;

        if (!refreshToken) {
            throw new UnauthorizedException('Missing refresh token');
        }
        
        try{
            const decoded = this.jwtService.verify(
                refreshToken,
                {
                    secret: process.env.JWT_SECRET,
                }
            );
            request.user = {
                id: decoded.id,
                email: decoded.email,
            };
            request.refreshToken = refreshToken;
            return true;
        }catch(error){
            throw new UnauthorizedException('Invalid or expired refresh token');
        }
    }
}