import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dtos/create-profile-dto';
import { UpdateProfileDto } from './dtos/update-profile.dto';

@Injectable()
export class ProfilesService {
    private profiles = [
        {
            id: randomUUID,
            name: 'Brian Atkins',
            description: `Looking for someone to merge with my heart. I'm a full-stack romantic who refactors my feelings until they pass all tests. Bonus points if you can debug my issues while we pair program over coffee. Lets commit to something beautiful together.`
        },
        {
            id: randomUUID,
            name: 'Brian Atkins',
            description: `Looking for someone to merge with my heart. I'm a full-stack romantic who refactors my feelings until they pass all tests. Bonus points if you can debug my issues while we pair program over coffee. Lets commit to something beautiful together.`
        },
        {
            id: randomUUID,
            name: 'Brian Atkins',
            description: `Looking for someone to merge with my heart. I'm a full-stack romantic who refactors my feelings until they pass all tests. Bonus points if you can debug my issues while we pair program over coffee. Lets commit to something beautiful together.`
        }
    ]

    findAll() {
        return this.profiles;
    }
    findOneById(id) {
        return this.profiles.find((profiles) => profiles.id === id);
    }
    create(createProfileDto: CreateProfileDto) {
        const createdProfile = {
            id: randomUUID(),
           ...createProfileDto
        };
        this.profiles.push(createdProfile);
        return createdProfile;
    }
    update(id, updateProfileDto: UpdateProfileDto) {
        const profileToUpdate = this.profiles.find(
            (existingProfile) => existingProfile.id === id
        )
        if(!profileToUpdate) {
            throw new NotFoundException(`profile intended to update with id ${id} has not been found`);
        }
        profileToUpdate.name = updateProfileDto.name;
        profileToUpdate.description = updateProfileDto.description;
        return profileToUpdate;
    }
   delete(id) {
         const profileToDelete = this.profiles.find(
            (existingProfile) => existingProfile.id === id
        )
        if (profileToDelete) {
        profileToDelete.description = "";
        profileToDelete.name = "";
        }  else {
            throw new NotFoundException(`Profile targeted for deletion with id ${id} has not been found`);
        }

    }
}
