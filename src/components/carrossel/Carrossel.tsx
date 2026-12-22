import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { Zoom } from "yet-another-react-lightbox/plugins";
import { safeImageUrl } from "../../lib/utils";

export default function Carrossel({ imagens }: { imagens: string[] }) {
  const [isZoomOpen, setZoomOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!imagens || imagens.length === 0) {
    return null;
  }

  const safeImagens = imagens.map((img) => safeImageUrl(img));

  return (
    <div style={{ position: "relative", width: "100%", borderRadius: "var(--radius-lg)", overflow: "hidden" }}>
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={20}
        slidesPerView={1}
        navigation={{
          nextEl: ".custom-swiper-next",
          prevEl: ".custom-swiper-prev",
        }}
        pagination={{ clickable: true }}
        onSlideChange={(swiper) => setCurrentIndex(swiper.activeIndex)}
        style={{
          width: "100%",
          backgroundColor: "#121212",
        }}
      >
        {safeImagens.map((image, index) => (
          <SwiperSlide key={index}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "440px",
                width: "100%",
                cursor: "pointer",
                position: "relative",
                backgroundColor: "#161616",
              }}
              onClick={() => {
                setZoomOpen(true);
                setCurrentIndex(index);
              }}
            >
              <img
                src={image}
                alt={`Foto ${index + 1}`}
                style={{
                  maxHeight: "100%",
                  maxWidth: "100%",
                  objectFit: "contain",
                  transition: "transform 0.4s ease",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 16,
                  right: 16,
                  backgroundColor: "rgba(0, 0, 0, 0.65)",
                  backdropFilter: "blur(6px)",
                  color: "#FFFFFF",
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontWeight: 500,
                }}
              >
                <Maximize2 size={13} />
                <span>Ampliar foto</span>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Setas customizadas modernas com Lucide icons */}
        {imagens.length > 1 && (
          <>
            <button
              type="button"
              className="custom-swiper-prev"
              style={{
                position: "absolute",
                top: "50%",
                left: 16,
                transform: "translateY(-50%)",
                zIndex: 10,
                width: 42,
                height: 42,
                borderRadius: "50%",
                backgroundColor: "rgba(255, 255, 255, 0.88)",
                backdropFilter: "blur(6px)",
                color: "#111111",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 14px rgba(0,0,0,0.25)",
                transition: "all 0.2s ease",
              }}
              aria-label="Foto anterior"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              className="custom-swiper-next"
              style={{
                position: "absolute",
                top: "50%",
                right: 16,
                transform: "translateY(-50%)",
                zIndex: 10,
                width: 42,
                height: 42,
                borderRadius: "50%",
                backgroundColor: "rgba(255, 255, 255, 0.88)",
                backdropFilter: "blur(6px)",
                color: "#111111",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 4px 14px rgba(0,0,0,0.25)",
                transition: "all 0.2s ease",
              }}
              aria-label="Siguiente foto"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}
      </Swiper>

            {/* Lightbox para Zoom */}
            {isZoomOpen && (
                <Lightbox
                    open={isZoomOpen}
                    close={() => setZoomOpen(false)}
                    slides={safeImagens.map(image => ({ src: image }))}
                    plugins={[Zoom]}
                    index={currentIndex}
                    zoom={{ maxZoomPixelRatio: 3 }}
                    on={{
                        view: ({ index }) => setCurrentIndex(index),
                        click: () => {
                            const zoomContainer = document.querySelector(".yarl__zoom-container") as HTMLElement | null;
                            if (zoomContainer) {
                              const zoomLevel = zoomContainer.style.transform;
                              if (zoomLevel && zoomLevel !== "none") {
                                zoomContainer.style.transform = "none";
                              } else {
                                zoomContainer.style.transform = "scale(2)";
                              }
                            }
                        },
                    }}
                />
            )}
        </div>
    );
};