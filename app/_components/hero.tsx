import Image from "next/image";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";
import dogImg from "../../public/hero-dog.webp";
import bgImg from "../../public/bg-hero.png";
import catImg from "../../public/cat-hero.png";
import petLogo from "../../public/logo-pet.png";
export function Hero() {
  return (
    <section className="bg-amber-100 lg:bg-[#E84C3D] text-white relative overflow-hidden">
      <div>
        <Image
          src={bgImg}
          alt="foto do dog"
          fill
          sizes="100vw"
          priority
          className="object-cover opacity-60 lg:hidden"
          data-aos="fade-left"
        />
        <div className="absolute inset-0 bg-black opacity-40 lg:hidden"></div>
      </div>

      <div className="flex bg-amber-100 items-center justify-center pt-4 mb-4 relative">
        <Image
          src={petLogo}
          alt="logo pet"
          quality={100}
          priority
          className="h-30 w-50 -mt-8"
        />
      </div>

      <div className="container mx-auto pt-16 pb-16 md:pb-0 px-4 relative">
        <article className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h1
              className=" text-3xl md:text-4xl lg:text-5xl font-bold leading-10"
              data-aos="fade-down"
            >
              Seu pet merece cuidado, carinho e atenção especial.
            </h1>
            <p className="lg:text-lg" data-aos="fade-right">
              Oferecemos os melhores serviços para garantir o bem-estar e a
              felicidade do seu amigo de quatro patas.
            </p>

            <a
              href="#"
              className="bg-green-500 px-5 py-2 rounded-md font-semibold flex items-center
              justify-center w-fit gap-2 hover:scale-115 duration-300 "
              data-aos="fade-up"
              data-aos-duration="600"
            >
              <WhatsappLogoIcon className="w-5 h-5" />
              Contato via Whatsapp
            </a>

            <div className="mt-8" data-aos="fade-right">
              <p className="text-sm mb-4">
                <b className="bg-black text-white px-2 py-1 rounded-md">5%</b>{" "}
                de desconto na primeira compra
              </p>
              <div className=" flex mt-4">
                <div className="w-32 hidden lg:block">
                  <Image
                    src={catImg}
                    alt="foto do cat"
                    quality={100}
                    className="object-fill"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:block h-full relative">
            <Image
              src={dogImg}
              alt="foto dog"
              className="object-contain h-40 w-40"
              fill
              sizes="(max-width: 768px) 0vw, 100vw"
              quality={100}
              priority
              data-aos="fade-left"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
