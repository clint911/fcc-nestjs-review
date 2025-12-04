import { CreateProfileDto } from './dtos/create-profile-dto';
import { UpdateProfileDto } from './dtos/update-profile.dto';
import { ProfilesService } from './profiles.service';
export declare class ProfilesController {
    private profileService;
    constructor(profileService: ProfilesService);
    findAll(location: string): {
        location: string;
    }[];
    findAllProfiles(): () => {
        id: typeof import("crypto").randomUUID;
        name: string;
        description: string;
    }[];
    findById(id: string): {
        id: typeof import("crypto").randomUUID;
        name: string;
        description: string;
    } | undefined;
    createUserProfile(createProfile: CreateProfileDto): {
        id: any;
        name: string;
        description: string;
    };
    partiallyUpdateProfile(id: string, updateProfile: UpdateProfileDto): {
        id: typeof import("crypto").randomUUID;
        name: string;
        description: string;
    };
    remove(id: string): void;
}
