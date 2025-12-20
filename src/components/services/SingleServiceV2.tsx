"use client";

import useHoverEffects from "@/hooks/useHoverEffects";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import ill2 from "@/assets/img/illustration/2.png";
import ill3 from "@/assets/img/illustration/3.png";
import ill4 from "@/assets/img/illustration/4.png";

interface DataType {
    id: number;
    activeClass: string;
    icon: string;
    subTitle: string;
    title: string;
    text: string;
    listData: string[];
    illustration: string; // ex.: "2.png", "3.png"
}

// mapa: nome do ficheiro -> imagem importada
const illustrationMap: Record<string, StaticImageData> = {
    "2.png": ill2,
    "3.png": ill3,
    "4.png": ill4,
};

const SingleServiceV2 = ({ service }: { service: DataType }) => {
    const { id, icon, subTitle, title, text, listData, illustration } = service;

    const {
        activeIndex,
        hoveredIndex,
        handleMouseEnter,
        handleMouseLeave,
        handleMouseMove,
        handleMouseLeaveWrapper,
    } = useHoverEffects();

    const illustrationSrc = illustrationMap[illustration];

    return (
        <li
            className={`hover-active-item ${activeIndex === hoveredIndex ? "active" : ""
                }`}
            onMouseEnter={() => handleMouseEnter(id)}
            onMouseLeave={handleMouseLeave}
        >
            <Link
                href={`/service-details/${id}`}
                className="service-hover-item"
                onMouseMove={(e) => handleMouseMove(e, id)}
                onMouseLeave={() => handleMouseLeaveWrapper(id)}
            >
                <div className="service-hover-content">
                    <div className="left">
                        <div className="icon">
                            {icon && (
                                <Image
                                    src={`/assets/img/icon/${icon}`}
                                    alt="Icon"
                                    width={145}
                                    height={160}
                                />
                            )}
                        </div>
                        <div className="item-title">
                            <span>{subTitle}</span>
                            <h2>{title}</h2>
                        </div>
                    </div>
                    <div className="details">
                        <p>{text}</p>
                        <ul className="list-style-five">
                            {listData?.map((data, index) => (
                                <li key={index}>{data}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="arrow">
                        <strong className="btn-arrow-xl">
                            <i className="fas fa-long-arrow-right" />
                        </strong>
                    </div>
                </div>

                <div
                    className={`service-hover-wrapper service-hover-wrapper-${id}`}
                    style={{
                        opacity: 0,
                        position: "absolute",
                        transition: "opacity 0.3s",
                    }}
                >
                    {illustrationSrc && (
                        <Image
                            className="service-hover-placeholder"
                            src={illustrationSrc}
                            width={450}
                            height={450}
                            alt="Service illustration"
                        />
                    )}
                </div>
            </Link>
        </li>
    );
};

export default SingleServiceV2;
