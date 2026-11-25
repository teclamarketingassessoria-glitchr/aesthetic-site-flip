import portaAbrir1 from "@/assets/products/porta-de-abrir-1.png.asset.json";
import portaAbrir2 from "@/assets/products/porta-de-abrir-2.png.asset.json";
import portaAbrir3 from "@/assets/products/porta-de-abrir-3.png.asset.json";
import portaCorrer1 from "@/assets/products/porta-de-correr-1.png.asset.json";
import portaCorrer2 from "@/assets/products/porta-de-correr-2.png.asset.json";
import portaCorrer3 from "@/assets/products/porta-de-correr-3.png.asset.json";
import portaCorrer4 from "@/assets/products/porta-de-correr-4.png.asset.json";
import portaCorrer5 from "@/assets/products/porta-de-correr-5.png.asset.json";
import portaCorrer6 from "@/assets/products/porta-de-correr-6.png.asset.json";
import janelas1 from "@/assets/products/janelas-1.png.asset.json";
import janelas2 from "@/assets/products/janelas-2.png.asset.json";
import janelas3 from "@/assets/products/janelas-3.png.asset.json";
import janelas4 from "@/assets/products/janelas-4.png.asset.json";
import janelaCorrer1 from "@/assets/products/janela-de-correr-1.png.asset.json";
import janelaCorrer2 from "@/assets/products/janela-de-correr-2.png.asset.json";
import janelaCorrer3 from "@/assets/products/janela-de-correr-3.png.asset.json";
import janelaCorrer4 from "@/assets/products/janela-de-correr-4.png.asset.json";
import maximAr1 from "@/assets/products/janela-maxim-ar-1.jpg.asset.json";
import maximAr2 from "@/assets/products/janela-maxim-ar-2.jpg.asset.json";
import maximAr3 from "@/assets/products/janela-maxim-ar-3.jpg.asset.json";

/**
 * Fotos reais do catálogo Carcki (documento enviado pelo cliente).
 * Categorias sem foto confirmada no catálogo (janela de abrir, basculante
 * e pivotante) ficam de fora e seguem com placeholder até o envio das fotos.
 */
export const productImages: Record<string, string[]> = {
  "porta-de-abrir": [portaAbrir1.url, portaAbrir2.url, portaAbrir3.url],
  "porta-de-correr": [
    portaCorrer1.url,
    portaCorrer2.url,
    portaCorrer3.url,
    portaCorrer4.url,
    portaCorrer5.url,
    portaCorrer6.url,
  ],
  janelas: [janelas1.url, janelas2.url, janelas3.url, janelas4.url],
  "janela-de-correr": [
    janelaCorrer1.url,
    janelaCorrer2.url,
    janelaCorrer3.url,
    janelaCorrer4.url,
  ],
  "janela-maxim-ar": [maximAr1.url, maximAr2.url, maximAr3.url],
};
