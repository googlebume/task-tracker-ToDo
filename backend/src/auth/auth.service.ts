import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

    constructor(
        private readonly jwt: JwtService,
    ) { }

    signToken(data: { email: string }) {
        return { 
            token: this.jwt.sign({ email: data.email })
        };
    }

    verifyToken(token) {
        this.jwt.verify(token)
    }
}
