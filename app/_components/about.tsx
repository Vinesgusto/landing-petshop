import Image from "next/image";
import about1Img from "../../public/about-1.png";
import about2Img from "../../public/about-2.png";
import { Check, MapPin } from "lucide-react";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";

export function About() {
  return (
    <section className="bg-[#FDF6ec] py-16">
      <div className="container px-4 mx-auto">
        <div
          className=" grid grid-cols-1 lg:grid-cols-2 gap-12 
      items-center"
        >
          <div
            className="relative"
            data-aos="fade-right"
            data-aos-anchor="#example-anchor"
            data-aos-offset="500"
            data-aos-duration="500"
          >
            <div className="relative w-full h-[400px] rounded-3xl overflow-hidden">
              <Image
                src={about1Img}
                alt="foto do dog"
                fill
                quality={100}
                priority
                className="object-cover hover:scale-110 duration-300"
              />
            </div>

            <div
              className="absolute w-40 h-40 right-4 -bottom-8 border-4
          overflow-hidden rounded-lg border-white"
            >
              <Image
                src={about2Img}
                alt="foto do dog2"
                fill
                quality={100}
                priority
                className="object-cover hover:scale-110 duration-300"
              />
            </div>
          </div>

          <div
            className="space-y-6 mt-10"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            <h2 className="text-4xl font-bold --font-poppins">SOBRE</h2>

            <p>
              Até que alguém ame um animal, uma parte de sua alma permanece
              adormecida. Acreditamos nisso e acreditamos no fácil acesso a
              coisas que fazem bem para nossa mente, corpo e espírito. Com uma
              oferta inteligente, excelente e um checkout seguro, você está em
              boas mãos.
            </p>
            <ul className="space-y-0">
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Aberto desde 2006.
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Equipe com mais de 10 veterinários.
              </li>
              <li className="flex items-center gap-2">
                <Check className="text-red-500" />
                Qualidade é nossa prioridade.
              </li>
            </ul>

            <div className="flex gap-2">
              <a
                href=""
                className="bg-[#E84C3D] text-white flex items-center justify-center w-fit
          gap-2 px-4 py-2 hover:scale-110 duration-300"
              >
                <WhatsappLogoIcon className="w-5 h-5 text-white" />
                Contato via Whatsapp
              </a>
              <a
                href="https://www.google.com/maps"
                className="text-black flex items-center justify-center w-fit
          gap-2 px-4 py-2 hover:scale-110 duration-300"
                target="_blank"
              >
                <MapPin className="w-5 h-5 text-black" />
                Endereço da Loja
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
