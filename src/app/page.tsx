import WelcomePage from "./welcome/welcome-page";

function WeddingFormContainer() {
  return (
    <main className="z-20">
      <WelcomePage />
    </main>
  );
}

export default function Page() {
  return (
      <WeddingFormContainer />
  );
}
