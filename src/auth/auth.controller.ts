import { Controller, Post, Body, UsePipes, ValidationPipe, UseGuards} from '@nestjs/common';
import { AuthService } from './auth.service';
import { loginDto, SignupDto, } from './auth.dto/auth.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';


@Controller('auth')
export class AuthController {
 constructor(private readonly authService: AuthService) {}

  @Post('signup') 
  @UsePipes(new ValidationPipe({ whitelist: true }))
  signup(@Body()signupDto:SignupDto){
  return this.authService.signup(signupDto)
  
}


@Post('Login')
  @UsePipes(new ValidationPipe({ whitelist: true }))
login(@Body() loginDto: loginDto) {
    return this.authService.login(loginDto.email, loginDto.password );
}



// @Post('adminLogin')
//     @UsePipes(new ValidationPipe({ whitelist: true }))
//     AdminUser(@Body()email:string, password){

//     }

}