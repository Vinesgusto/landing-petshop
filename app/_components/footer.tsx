import golden from "../../public/golden.png";
import royal from "../../public/royal.png";
import whiskas from "../../public/whiskas.png";
import primier from "../../public/primier.png";
import natural from "../../public/natural.png";
import Image from "next/image";
import {
  FacebookLogoIcon,
  InstagramLogoIcon,
} from "@phosphor-icons/react/dist/ssr";

const brands = [
  { name: "Royal Canin", logo: royal },
  { name: "Golden", logo: golden },
  { name: "Primier", logo: primier },
  { name: "Formula Natural", logo: natural },
  { name: "Whiskas", logo: whiskas },
  { name: "Golden", logo: golden },
];

export function Footer() {
  return (
    <section className="bg-[#E84C3D] py-16 text-white">
      <div className="container mx-auto px-4">
        <div className="border-b border-white/20 pb-8">
          <h4
            className="text-3xl font-semibold mb-8 text-center"
            data-aos="fade-right"
          >
            Marcas que Trabalhamos
          </h4>

          <div
            className="grid grid-cols-2 lg:grid-cols-6 gap-8"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            {brands.map((item, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-lg flex items-center justify-center"
              >
                <Image
                  src={item.logo}
                  alt={item.name}
                  width={100}
                  height={50}
                  quality={100}
                  style={{
                    width: "auto",
                    height: "auto",
                  }}
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
        <footer
          className="grid text-center grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 mt-5"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          {/* col 1 */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">Pet Shop Dev</h3>
            <p className="mb-4">
              Cuidando do seu melhor amigo com amor e dedicação
            </p>
            <a href="" className="bg-green-500 px-4 py-2 rounded-md">
              Contato via Whatsapp
            </a>
          </div>
          {/* col 2 */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">Contatos</h3>
            <p>Email: petshop@gmail.com</p>
            <p>Telefone: (22) 9 9999-9999</p>
            <p>Rua L, Centro, São Paulo | SP </p>
          </div>
          {/* col 3 */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">Redes Sociais</h3>
            <div className="flex gap-4 justify-center items-center">
              <a href="#">
                <FacebookLogoIcon className="w-8 h-8" />
              </a>
              <a href="#">
                <InstagramLogoIcon className="w-8 h-8" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
