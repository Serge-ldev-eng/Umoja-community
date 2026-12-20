export type CommunityType = 'PUBLIC' | 'PRIVATE';

export interface Community {
  id: string;
  name: string;
  description: string;
  type: CommunityType;
  createdAt: Date;
}
