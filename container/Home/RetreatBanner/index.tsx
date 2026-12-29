import React, { useEffect, useState } from "react";
import { FiExternalLink } from "react-icons/fi";
import { Container, Cta, Image, Info, Text } from "./styles";

// Destaque temporário: o card some sozinho quando as inscrições encerram.
const REGISTRATION_DEADLINE = new Date("2027-01-31T23:59:59-03:00");
const EVENT_URL = "https://eventos.pibpam.org/eventos/retiro-de-carnaval-2027";
const EVENT_IMAGE =
  "https://qthkzynzpnfuazddhlus.supabase.co/storage/v1/object/public/banners/eventos/1b8f19bf-5286-4abf-85bd-b58e6cd19a5d.jpg";

interface IRetreatBannerProps {
  onOpen: (url: string) => void;
}

const RetreatBanner: React.FC<IRetreatBannerProps> = ({ onOpen }) => {
  // A página é gerada estaticamente: só o cliente sabe se o prazo já passou.
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(new Date() <= REGISTRATION_DEADLINE);
  }, []);

  if (!open) return null;

  return (
    <Container type="button" onClick={() => onOpen(EVENT_URL)}>
      <Image src={EVENT_IMAGE} alt="Retiro espiritual 2027: Vivendo o Evangelho" />
      <Info>
        <Text>
          <strong>Retiro de Carnaval 2027</strong>
          <span>6 a 9 de fevereiro · Inscrições até 31/01</span>
        </Text>
        <Cta>
          Inscreva-se
          <FiExternalLink aria-hidden />
        </Cta>
      </Info>
    </Container>
  );
};

export default RetreatBanner;
