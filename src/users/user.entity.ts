import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 'users' }) // This decorator marks the class as a table named 'users'.
export class User {
  @PrimaryGeneratedColumn('uuid') // Creates a primary key column that auto-generates a UUID.
  id: string;

  @Column() // A standard column. TypeORM infers VARCHAR from the 'string' type.
  name: string;

  @Column({ unique: true }) // A standard column, but with a UNIQUE constraint.
  email: string;

  @Column()
  password_hash: string; // We will store the hashed password here.
}
