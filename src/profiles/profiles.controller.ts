import { Body, Controller, Get, Param, Post, Query,Put, Delete, HttpCode, HttpStatus, ValidationPipe, UseGuards } from '@nestjs/common';
import { CreateProfileDto } from './dtos/create-profile-dto';
import { UpdateProfileDto } from './dtos/update-profile.dto';
import { ProfilesService } from './profiles.service';
import { ProfilesGuard } from './profiles.guard';

@Controller('profiles')
export class ProfilesController {
    constructor(private profileService: ProfilesService) {}
    @Get()
    findAll(@Query('location')  location: string){
        return [{ location }]
    }
    @Get()
    findAllProfiles() {
        return this.profileService.findAll;
    }
    @Get(':id')
    findById(@Param('id') id: string) {
        return this.profileService.findOneById(id);
    }
    @Post()
    createUserProfile(@Body() createProfile: CreateProfileDto){
        return this.profileService.create(createProfile);

    }
    @Put(':id')
    partiallyUpdateProfile(@Param('id') id: string,  @Body() updateProfile: UpdateProfileDto) {
        return this.profileService.update(id, updateProfile);
    }
    @Delete(':id')
    @UseGuards(ProfilesGuard)
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string){
        this.profileService.delete(id);
    }


}
