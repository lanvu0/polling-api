import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('users', table => {
    table.increments('id').primary();
    table.string('username').notNullable().unique();
    table.string('email').notNullable().unique();
    table.string('password_hash').notNullable();
    table.timestamps(true, true); // Adds created_at and updated_at
  });
}


export async function down(knex: Knex): Promise<void> {
  // Reverses the up function
  return knex.schema.dropTable('users');
}

