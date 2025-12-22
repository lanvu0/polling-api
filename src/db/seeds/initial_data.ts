import type { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {

  // Deletes ALL existing entries in correct order (bottom up)
  await knex("votes").del();
  await knex("poll_options").del();
  await knex("polls").del();
  await knex("users").del();

  // Insert users
  const [user1, user2] = await knex("users").insert([
    {
      username: "alice",
      email: "alice@example.com",
      password_hash: "$2a$10$SomethingFake"
    },
    {
      username: "bob",
      email: "bob@example.com",
      password_hash: "$2a$10$SomethingFake"
    },
  ]).returning("id"); // .returning() gives us IDs created by PG

  // Insert a Poll for Alice
  const [poll] = await knex("polls").insert({
    question: "Which JS Framework is best for Big Tech?",
    user_id: user1.id
  }).returning("*");

  // Insert Options for that Poll
  const options = await knex("poll_options").insert([
    { option_text: "React", poll_id: poll!.id },
    { option_text: "Vue", poll_id: poll!.id },
    { option_text: "Svelte", poll_id: poll!.id },
  ]).returning("*");

  // We know options[0] exists
  const reactOptionId = options[0]!.id;

  // Bob votes for React
  await knex("votes").insert({
    user_id: user2.id,
    poll_id: poll.id,
    option_id: reactOptionId
  });

  console.log("Database Seeded Successfully!");
};
