import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('poll_options', table => {
    table.increments('id').primary();
    table.string('option_text').notNullable();
    table.integer('poll_id').unsigned().references('id').inTable('polls').onDelete('CASCADE');
  });
}


export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTable('poll_options');
}

