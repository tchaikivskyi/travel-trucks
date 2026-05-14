import Container from "@components/Container/Container";
import Button from "@ui/Button/Button";

export default function Home() {
  return (
    <Container>
      <h1>Campers of your dreams</h1>
      <Button>View Now</Button>
      <Button variant="secondary">View Now</Button>
    </Container>
  );
}