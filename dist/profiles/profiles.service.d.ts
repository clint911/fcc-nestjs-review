import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dtos/create-profile-dto';
import { UpdateProfileDto } from './dtos/update-profile.dto';
export declare class ProfilesService {
    private profiles;
    findAll(): {
        id: typeof randomUUID;
        name: string;
        description: string;
    }[];
    findOneById(id: any): {
        id: typeof randomUUID;
        name: string;
        description: string;
    } | undefined;
    create(createProfileDto: CreateProfileDto): {
        id: any;
        name: string;
        description: string;
    };
    update(id: any, updateProfileDto: UpdateProfileDto): {
        id: typeof randomUUID;
        name: string;
        description: string;
    };
    delete(id: any): void;
}
