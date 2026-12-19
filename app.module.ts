import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma.service';
import { AuthGuard } from './auth.guard';
@Module({imports:[JwtModule.register({secret:process.env.JWT_SECRET||'development-only-change-me',signOptions:{expiresIn:process.env.JWT_EXPIRES_IN||'1d'}})],controllers:[AppController],providers:[AppService,PrismaService,AuthGuard]}) export class AppModule {}
