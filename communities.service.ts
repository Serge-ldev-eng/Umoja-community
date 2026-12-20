import { Injectable, NotFoundException } from '@nestjs/common';
import { Community } from './community.interface';
import { CreateCommunityDto } from './dto/create-community.dto';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) return this.communities;
    return this.communities.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  findOne(id: string): Community {
    const found = this.communities.find((c) => c.id === id);
    if (!found) throw new NotFoundException(`Community ${id} not found`);
    return found;
  }

  create(dto: CreateCommunityDto): Community {
    const community: Community = {
      id: Date.now().toString(),
      name: dto.name,
      description: dto.description,
      type: dto.type || 'PUBLIC',
      createdAt: new Date(),
    };
    this.communities.push(community);
    return community;
  }
}
