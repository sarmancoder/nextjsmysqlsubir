import { getTodos } from "./actions";
import HomePage from "./HomePage";

export default async function Home() {
  const todos = await getTodos()
  console.log(todos)
  return (
    <HomePage tasks={todos} />
  );
}
