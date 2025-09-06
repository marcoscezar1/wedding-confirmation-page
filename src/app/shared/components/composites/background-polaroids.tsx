import DecorativePolaroid from "./decorative-polaroid";

export default function BackgroundPolaroids() {
  // Gera posições aleatórias para as polaroids
  const polaroids = [
    {
      id: 1,
      src: "/assets/img/ano-novo.jpeg",
      alt: "Primeiro ano novo na praia",
      rotation: Math.random() * 60 - 30,
      position: { top: "10%", left: "5%" },
      size: "xl" as const,
      caption: "Primeiro ano novo na praia ❤️",
      backText: "Lembranças do nosso primeiro ano novo na praia. Combinamos de sempre passar cada ano novo juntos, apesar da distância."
    },
    {
      id: 2,
      src: "/assets/img/bruxinha.jpeg",
      alt: "Foto fantasiados de bruxos",
      rotation: Math.random() * 60 - 30,
      position: { top: "25%", left: "85%" },
      size: "xl" as const,
      caption: "Lembrança da nossa viagem para Cabo Frio",
      backText: "Nossa viagem para Cabo Frio e ela enfeitiçando meu coração."
    },
    {
      id: 3,
      src: "/assets/img/almoco.jpeg",
      alt: "Nosso almoço de comemoração de um 1 ano de namoro",
      rotation: Math.random() * 60 - 30,
      position: { top: "60%", left: "10%" },
      size: "md" as const,
      caption: "Comemorando um ano de namoro 🌟",
      backText: "Comemorando o primeiro ano de namoro com um almoço na confeitaria Colombo."
    },
    {
      id: 4,
      src: "/assets/img/pampulha.jpeg",
      alt: "Decorative photo 4",
      rotation: Math.random() * 60 - 30,
      position: { top: "70%", left: "90%" },
      size: "lg" as const,
      caption: "Juntos para sempre 💍",
      backText: "A partir de hoje, prometemos estar juntos em todos os momentos. Nosso amor é eterno e nossa união é abençoada."
    },
    {
      id: 5,
      src: "/assets/img/image-1.jpg",
      alt: "Decorative photo 5",
      rotation: Math.random() * 60 - 30,
      position: { top: "40%", left: "10%" },
      size: "md" as const,
      caption: "Nosso lar ❤️",
      backText: "Construímos juntos um lar cheio de amor, carinho e felicidade. Cada canto da nossa casa é preenchido com memórias especiais."
    },
    {
      id: 6,
      src: "/assets/img/rock.jpeg",
      alt: "Decorative photo 6",
      rotation: Math.random() * 60 - 30,
      position: { top: "80%", left: "10%" },
      size: "lg" as const,
      caption: "Família e amigos 👨‍👩‍👧‍👦",
      backText: "Nossos familiares e amigos são testemunhas do nosso amor. Eles nos apoiam e celebram conosco este momento único."
    },
    {
      id: 7,
      src: "/assets/img/image-1.jpg",
      alt: "Decorative photo 7",
      rotation: Math.random() * 60 - 30,
      position: { top: "10%", left: "80%" },
      size: "md" as const,
      caption: "Sonhos realizados ✨",
      backText: "Todos os nossos sonhos estão se tornando realidade. Juntos, podemos conquistar tudo e seremos felizes para sempre."
    },
    {
      id: 8,
      src: "/assets/img/dia-pedido.jpeg",
      alt: "Decorative photo 8",
      rotation: Math.random() * 60 - 30,
      position: { top: "50%", left: "80%" },
      size: "xl" as const,
      caption: "Amor eterno 💕",
      backText: "Nosso amor é eterno e verdadeiro. Prometemos nos amar e cuidar um do outro até o fim dos nossos dias. Para sempre."
    }
  ];

  return (
    <>
      {polaroids.map((polaroid) => (
        <DecorativePolaroid
          key={polaroid.id}
          src={polaroid.src}
          alt={polaroid.alt}
          rotation={polaroid.rotation}
          position={polaroid.position}
          size={polaroid.size}
          caption={polaroid.caption}
          backText={polaroid.backText}
        />
      ))}
    </>
  );
}
