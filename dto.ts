import { IsEmail,IsString,MinLength,IsOptional,IsIn } from 'class-validator';
export class RegisterDto {@IsString() name:string; @IsEmail() email:string; @MinLength(8) password:string; @IsString() organizationName:string}
export class LoginDto {@IsEmail() email:string; @IsString() password:string}
export class ProjectDto {@IsString() name:string; @IsOptional() @IsString() description?:string}
export class TaskDto {@IsString() title:string; @IsString() projectId:string; @IsOptional() @IsString() description?:string; @IsOptional() @IsIn(['TODO','IN_PROGRESS','DONE']) status?:string; @IsOptional() @IsIn(['LOW','MEDIUM','HIGH','URGENT']) priority?:string}
