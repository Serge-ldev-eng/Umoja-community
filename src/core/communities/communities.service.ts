import { Injectable, NotFoundException } from '@nestjs/common';
import { Community } from './community.interface';
import { CreateCommunityDto } from './create-community.dto';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [
    { id: '1', name: 'Dev Community', description: 'For developers', members: 120 },
    { id: '2', name: 'Design Community', description: 'For designers', members: 80 },
  ];

  findAll(search?: string) {
    if (!search) return this.communities;
    return this.communities.filter(
      (c) =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.description.toLowerCase().includes(search.toLowerCase()),
    );
  }

  findOne(id: string) {
    const community = this.communities.find((c) => c.id === id);
    if (!community)
      throw new NotFoundException(`Community with id ${id} not found`);
    return community;
  }

  create(dto: CreateCommunityDto) {
    const community: Community = {
      id: Date.now().toString(),
      ...dto,
      members: 0,
    };
    this.communities.push(community);
    return community;
  }
}
