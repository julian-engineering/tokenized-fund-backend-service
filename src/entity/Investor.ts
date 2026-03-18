import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Investor {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column({ unique: true })
  walletAddress?: string;

  @Column({ default: false })
  frozen?: boolean;

  @Column({ default: 0 })
  holding?: number;

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}
