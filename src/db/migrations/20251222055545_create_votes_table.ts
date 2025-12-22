import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('votes', table => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
    table.integer('poll_id').unsigned().references('id').inTable('polls').onDelete('CASCADE');
    table.integer('option_id').unsigned().references('id').inTable('poll_options').onDelete('CASCADE');

    // Constraint to prevent user from voting the same poll twice
    table.unique(['user_id', 'poll_id']);
  });
}


export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTable('votes');
}

