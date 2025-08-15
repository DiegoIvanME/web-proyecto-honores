import type { ReactNode } from "react";
import "./App.css";
import { Banner } from "./Banner/Banner";
import { Footer } from "./Footer/Footer";
import imagenDota from "./assets/Imagen DOTA.jpg";
import visionTransformer from "./assets/VIT.jpg";
import citiesConference from "./assets/Smart Cities.webp";

const Separator = () => {
  return (
    <hr className="my-12 border-t-4 separator rounded-full w-2/3 mx-auto" />
  );
};

type SectionProps = Readonly<{
  title: string;
  children: ReactNode;
}>;

const Section = ({ title, children }: SectionProps) => {
  return (
    <div className="flex-col start-0 p-15">
      <h1>{title}</h1>
      <div className="mt-10 w-2/3 mx-auto">{children}</div>
    </div>
  );
};

function App() {
  return (
    <>
      {/* Full-screen header section */}
      <Banner title="Detección de Objetos en Imágenes Aéreas" />
      <div className="min-w-screen">
        <Section title="Introducción">
          <div className="flex items-center">
            <p className="text-justify text-xl">
              La detección de objetos de interés en imágenes aéreas con
              herramientas de inteligencia artificial es una tarea que tiene
              aplicaciones en áreas como la vigilancia urbana, el monitoreo de
              cultivos y el monitoreo de uso de suelo. No obstante, esta
              presenta varios retos que incluyen la resolución de las imágenes
              capturadas, el rango de vehículos aéreos como drones, oclusión, y
              en algunos casos condiciones atmosféricas adversas. Encontrar
              maneras de aminorar el impacto de esos problemas ayudaría a
              mejorar la precisión y confiabilidad de estos sistemas de
              monitoreo automáticos.
            </p>
            <img
              src={imagenDota}
              alt="Imagen del Dataset DOTA"
              className="w-[100%] h-[100%] ml-10"
            />
          </div>
        </Section>

        <Separator />

        <Section title="Contexto">
          <p className="text-justify text-xl">
            Los modelos de detección de objetos han tenido mejoras
            significativas a lo largo de los años, permitiendo reconocer
            patrones más complejos, mejoras en la generalización, así como
            tiempos de respuesta más rápidos, y algoritmos más sofisticados como
            los transformadores de visión.
          </p>
          <img
            src={visionTransformer}
            alt="Arquitectura de los Transformadores de Visión"
            className="w-[40%] h-[40%] m-10 self-center"
          />
          <p className="mt-10 text-justify text-xl">
            No obstante, los retos particulares que presentan las imágenes
            aéreas aún obstaculizan que dichos modelos tengan mejor rendimiento
            en este tipo de datos. Una de las maneras en las que podemos
            acercarnos a este problema no es mejorando los modelos, sino
            tratando de mejorar la calidad de la entrada a través del
            preprocesamiento de imágenes. Entre las técnicas que pueden ser
            utilizadas son el re-escalado de imágenes con algoritmos
            tradicionales y con redes generativas adversativas (GAN), aplicación
            de filtros de afilado y desenfoque, combinación de información RGB
            con cercana al rango infrarrojo (NIR) entre otras.
          </p>
        </Section>

        <Separator />

        <Section title="Objetivo General">
          <h1 className="mt-10 font-bold italic">
            Explorar estrategias para mejorar la precisión de modelos de
            detección de objetos de aprendizaje profundo con base en imágenes
            aéreas.
          </h1>
        </Section>

        <Separator />

        <Section title="Objetivos Específicos">
          <ul className="text-justify text-xl">
            <li>
              <span className="mt-10  w-2/3 mx-auto">
                <span className="font-bold">Analizar</span> la eficiencia del
                uso de filtros para optimizar el rendimiento de modelos de
                visión en imágenes aéreas.
              </span>
            </li>
            <li>
              <span className="font-bold">Implementar</span> alternativas a la
              reducción de escala de imágenes, como cortes uniformes y cortes
              basados en la densidad de las imágenes.
            </li>
            <li>
              <span className="font-bold">Evaluar</span> la aplicación de estas
              mejoras en la detección de objetos en tiempo real mediante drones.
            </li>
          </ul>
        </Section>
        <Separator />

        <Section title="Reflexión final">
          <span className="text-xl">
            <p className="text-justify">
              Uno de los principales retos que hemos encontrado a la hora de
              trabajar en este proyecto es que el estado del arte avanza
              demasiado rápido. Cuando apenas estamos terminando de hacer
              nuestros experimentos con cierto modelo, se publica otro con mejor
              rendimiento y mejoras que podemos aplicar en el proyecto. También,
              los objetos de interés que se quieran detectar pueden presentar un
              reto en sí, ya que en las imágenes aéreas hay cierta perdida de
              detalles que permiten que no se puedan distinguir cierto tipo de
              vehículos con otros. Igualmente, la cantidad de recursos necesaria
              para entrenar estos modelos incrementa entre más complejo sea el
              modelo y en la cantidad de imágenes que queremos utilizar para el
              entrenamiento, por lo que nos tenemos que adaptar a estas
              limitaciones mientras desarrollamos el proyecto.
            </p>

            <p className="text-justify">
              De manera personal, estos retos nos motivan para continuar con el
              proyecto, ya que expande el abanico de acercamientos que podemos
              tener al problema, así como nos motiva a avanzar de manera rápida
              con la investigación para mantenernos a la vanguardia de los
              últimos avances.
            </p>
          </span>
        </Section>

        <Separator />

        <Section title="Progreso Actual">
          <p className="text-xl">¡Conoce nuestros avances publicados!</p>
          <div className="flex-col items-center justify-center align-middle">
            <a
              href="https://link.springer.com/chapter/10.1007/978-3-031-85324-1_6"
              target="_blank"
            >
              <img
                src={citiesConference}
                alt="Congreso Iberoamericano de Ciudades Inteligentes"
                className="w-[40%] h-[40%] m-10 mx-auto"
              />
            </a>
            <a
              className="text-4xl"
              href="https://link.springer.com/chapter/10.1007/978-3-031-85324-1_6"
              target="_blank"
            >
              Assessing General Object Detectors for Aerial Surveillance
            </a>
            <p className="text-xl m-2">
              Diego Martínez-Escobar, Mateo Caso-Benítez, Azuany Mila-Ceron &
              Zobeida Guzmán
            </p>

            <p className="text-2xl m-5">
              Presentado en el VII Congreso Iberoamericano de Ciudades
              Inteligentes
            </p>
          </div>
        </Section>
      </div>

      <Footer />
    </>
  );
}

export default App;
