"use client";

import useEmblaCarousel from "embla-carousel-react";
import {
  ChevronLeft,
  ChevronRight,
  Scissors,
  Stethoscope,
  PawPrint,
  Droplets,
  Ear,
  Smile,
  Clock,
} from "lucide-react";
import { WhatsappLogoIcon } from "@phosphor-icons/react";
import { title } from "process";

const services = [
  {
    title: "Banho e Tosa",
    description:
      "Inclui banho com produtos específicos para o tipo de pelagem e pele do animal corte de unhas, limpeza das orelhas e tosa personalizada (higiênica ou estilizada).",
    duration: "1h",
    price: "$50",
    icon: <Scissors />,
    linkText:
      "Olá, vi no site sobre Banho e Tosa e gostaria de mais informações.",
  },
  {
    title: "Consulta Veterinária",
    description:
      "Avaliação completa da saúde do seu pet com verificação de peso, temperatura, batimentos e orientações sobre alimentação, vacinas e cuidados gerais.",
    duration: "30min",
    price: "$40",
    icon: <Stethoscope />,
    linkText:
      "Olá, vi no site sobre Consulta Veterinária e gostaria de mais informações.",
  },
  {
    title: "Corte de Unhas",
    description:
      "Corte seguro das unhas do seu pet realizado por profissionais, evitando desconforto, machucados e ajudando na saúde das patas.",
    duration: "15min",
    price: "$15",
    icon: <PawPrint />,
    linkText:
      "Olá, vi no site sobre Corte de Unhas e gostaria de mais informações.",
  },
  {
    title: "Hidratação da Pelagem",
    description:
      "Tratamento especial para hidratar e fortalecer os pelos do seu pet, deixando a pelagem mais macia, brilhante e saudável.",
    duration: "40min",
    price: "$35",
    icon: <Droplets />,
    linkText:
      "Olá, vi no site sobre Hidratação da Pelagem e gostaria de mais informações.",
  },
  {
    title: "Limpeza de Ouvidos",
    description:
      "Procedimento cuidadoso para remoção de sujeiras e prevenção de infecções nos ouvidos do seu pet, garantindo mais conforto e saúde.",
    duration: "20min",
    price: "$20",
    icon: <Ear />,
    linkText:
      "Olá, vi no site sobre Limpeza de Ouvidos e gostaria de mais informações.",
  },
  {
    title: "Escovação de Dentes",
    description:
      "Higienização bucal para remover placa bacteriana e prevenir mau hálito, ajudando a manter os dentes e gengivas do seu pet saudáveis.",
    duration: "25min",
    price: "$25",
    icon: <Smile />,
    linkText:
      "Olá, vi no site sobre Escovação de Dentes e gostaria de mais informações.",
  },
];

export function Services() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
    breakpoints: { "(min-width: 768px)": { slidesToScroll: 3 } },
  });

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div>
          <h2 className="text-4xl font-bold mb-12"> Serviços</h2>

          <div className="relative">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {services.map((item, index) => (
                  <div
                    key={index}
                    className="flex-[0_0_100%] min-w-0 md:flex-[0_0_calc(100%/3)] px-3"
                  >
                    <article
                      className="bg-[#1e293b] text-white rounded-2xl p-6 space-y-4 h-full flex flex-col"
                      data-aos="fade-up"
                      data-aos-duration="1000"
                    >
                      <div className="flex-1 flex items-start justify-between">
                        <div className="flex gap-3">
                          <span className="text-3xl">{item.icon}</span>
                          <div>
                            <h3 className="font-bold text-xl my-1">
                              {item.title}
                            </h3>
                            <p className="text-gray-400 text-sm select-none">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-gray-700 pt-4 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4" />
                          <span>{item.duration}</span>
                        </div>
                        <a
                          href=""
                          className="flex items-center  justify-center gap-2 hover:bg-red-500 px-4 py-1 rounded-md duration-300"
                        >
                          <WhatsappLogoIcon className="w-5 h-5" />
                          Entrar em Contato
                        </a>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            <button
              className=" absolute bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10 hover:scale-120 duration-300
              left-3 -translate-y-1/2 -translate-x-1/2 top-1/2"
              onClick={scrollPrev}
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            <button
              className=" absolute bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10 hover:scale-120 duration-300
              -right-7 -translate-y-1/2 -translate-x-1/2 top-1/2"
              onClick={scrollNext}
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
