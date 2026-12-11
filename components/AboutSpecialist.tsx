import Image from "next/image";
import { Arrow, Flower } from "./UI";
export default function AboutSpecialist() {
  return (
    <section id="about">
      <div className="portrait">
        <Image alt="Елена Романова" src="/beauty/elena.webp" fill unoptimized />
      </div>
      <div className="bio">
        <Flower />
        <h2>
          Елена <em>Романова</em>
        </h2>
        <p className="role">Косметолог-эстетист в Москве</p>
        <p>
          Работаю с кожей с 2016 года. На первой встрече расспрошу, чем вы
          пользуетесь дома, что вам нравится в своей коже и что хочется
          изменить.
        </p>
        <p>
          После осмотра предложу варианты ухода и объясню, зачем нужен каждый
          этап.
        </p>
        <a className="link" href="#first-visit">
          Как проходит первый визит <Arrow />
        </a>
      </div>
    </section>
  );
}
