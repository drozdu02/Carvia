import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt/dist/jwt.service";

@Injectable()
export class JwtAuthGuard implements CanActivate{
    
    constructor(
        private readonly jwtService: JwtService,
    ){}
    canActivate(context: ExecutionContext): boolean{
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers.authorization;
        const cookieToken = request.cookies?.access_token;
        const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : undefined;
        const token = cookieToken ?? bearerToken;


        if (!token) {
            throw new UnauthorizedException('Missing access token');
        }
        try{
            const secret = process.env.JWT_SECRET;
            if (!secret) {
                throw new UnauthorizedException('Server configuration error');
            }
            
            const decoded = this.jwtService.verify(token, { secret });
            request.user = {
                id: decoded.id,
                email: decoded.email,
            };
            return true;
        }catch(error : any){
            throw new UnauthorizedException('Invalid or expired token');
            
        }

    }
}