import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class LinkShortener {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'long_url' })
  longUrl: string;

  @Column({ name: 'short_url' })
  shortUrl: string;
}
