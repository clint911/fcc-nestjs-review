"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfilesService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
let ProfilesService = class ProfilesService {
    profiles = [
        {
            id: crypto_1.randomUUID,
            name: 'Brian Atkins',
            description: `Looking for someone to merge with my heart. I'm a full-stack romantic who refactors my feelings until they pass all tests. Bonus points if you can debug my issues while we pair program over coffee. Lets commit to something beautiful together.`
        },
        {
            id: crypto_1.randomUUID,
            name: 'Brian Atkins',
            description: `Looking for someone to merge with my heart. I'm a full-stack romantic who refactors my feelings until they pass all tests. Bonus points if you can debug my issues while we pair program over coffee. Lets commit to something beautiful together.`
        },
        {
            id: crypto_1.randomUUID,
            name: 'Brian Atkins',
            description: `Looking for someone to merge with my heart. I'm a full-stack romantic who refactors my feelings until they pass all tests. Bonus points if you can debug my issues while we pair program over coffee. Lets commit to something beautiful together.`
        }
    ];
    findAll() {
        return this.profiles;
    }
    findOneById(id) {
        return this.profiles.find((profiles) => profiles.id === id);
    }
    create(createProfileDto) {
        const createdProfile = {
            id: (0, crypto_1.randomUUID)(),
            ...createProfileDto
        };
        this.profiles.push(createdProfile);
        return createdProfile;
    }
    update(id, updateProfileDto) {
        const profileToUpdate = this.profiles.find((existingProfile) => existingProfile.id === id);
        if (!profileToUpdate) {
            throw new common_1.NotFoundException(`profile intended to update with id ${id} has not been found`);
        }
        profileToUpdate.name = updateProfileDto.name;
        profileToUpdate.description = updateProfileDto.description;
        return profileToUpdate;
    }
    delete(id) {
        const profileToDelete = this.profiles.find((existingProfile) => existingProfile.id === id);
        if (profileToDelete) {
            profileToDelete.description = "";
            profileToDelete.name = "";
        }
        else {
            throw new common_1.NotFoundException(`Profile targeted for deletion with id ${id} has not been found`);
        }
    }
};
exports.ProfilesService = ProfilesService;
exports.ProfilesService = ProfilesService = __decorate([
    (0, common_1.Injectable)()
], ProfilesService);
//# sourceMappingURL=profiles.service.js.map