import {Controller,Get,Post,Patch,Body,Param,Req,UseGuards,UnauthorizedException} from '@nestjs/common'; import {AuthGuard} from './auth.guard'; import {AppService} from './app.service'; import {RegisterDto,LoginDto,ProjectDto,TaskDto} from './dto'; import {PrismaService} from './prisma.service';
@Controller() export class AppController{constructor(private s:AppService,private db:PrismaService){}
@Get('health') health(){return {status:'ok',service:'NEXORA API',version:'1.0.0'}}
@Post('auth/register') register(@Body()d:RegisterDto){return this.s.register(d)} @Post('auth/login') login(@Body()d:LoginDto){return this.s.login(d)}
@Get('me') @UseGuards(AuthGuard) me(@Req()r:any){return this.db.user.findUnique({where:{id:r.user.sub},select:{id:true,name:true,email:true,createdAt:true}})}
@Get('dashboard') @UseGuards(AuthGuard) dashboard(@Req()r:any){return this.s.overview(r.user.sub,r.user.organizationId)}
@Get('projects') @UseGuards(AuthGuard) projects(@Req()r:any){return this.s.projects(r.user.organizationId)} @Post('projects') @UseGuards(AuthGuard) createProject(@Req()r:any,@Body()d:ProjectDto){return this.s.createProject(r.user.organizationId,d)}
@Get('tasks') @UseGuards(AuthGuard) tasks(@Req()r:any){return this.s.tasks(r.user.organizationId)} @Post('tasks') @UseGuards(AuthGuard) createTask(@Req()r:any,@Body()d:TaskDto){return this.s.createTask(r.user.organizationId,d)} @Patch('tasks/:id') @UseGuards(AuthGuard) updateTask(@Req()r:any,@Param('id')id:string,@Body()d:any){return this.s.updateTask(r.user.organizationId,id,d)}
}
