import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Investor {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column({ nullable: true, unique: true })
  walletAddress?: string;

  @Column({ nullable: true })
  name?: string;

  @Column({ nullable: true })
  address?: string;

  @Column({ nullable: true })
  personalId?: string;

  @Column({ nullable: true })
  email?: string;

  @Column({ type: 'date', nullable: true })
  dateOfBirth?: string;

  @Column({ default: false })
  frozen?: boolean;

  @Column({ default: 0 })
  holding?: number;

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}
