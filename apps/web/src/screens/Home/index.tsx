import { useHomeHook } from './hook';
import { HomeContainer } from './style';

export default function Home() {
  const { count, handleIncrement, handleDecrement } = useHomeHook();

  return (
    <HomeContainer>
      <h1>Home Page</h1>
      <p>Contador: {count}</p>
      <button onClick={handleIncrement}>Incrementar</button>
      <button onClick={handleDecrement}>Decrementar</button>
    </HomeContainer>
  );
}
