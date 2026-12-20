export class CreateCommunityDto {
  name: string;
  description: string;
  type?: 'PUBLIC' | 'PRIVATE';
}
