import { useState, useEffect } from "react";

function ImageSlider({ images }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (!images || images.length === 0) return;

        const interval = setInterval(() => {
            setIndex((i) => (i + 1) % images.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [images]);

    if (!images || images.length === 0) return null;

    return (
        <div
            style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "12px",
                height: "230px",
                border: "1px solid #ddd",
                cursor: "zoom-in",
            }}
        >
            <img
                src={images[index]}
                alt=""
                style={{
                    width: "100%",
                    height: "230px",
                    objectFit: "cover",
                    transition: "transform 0.4s ease-in-out",
                }}
                onMouseOver={(e) => (e.target.style.transform = "scale(1.3)")}
                onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
            />

            {/* Dots */}
            <div
                style={{
                    position: "absolute",
                    bottom: "10px",
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    gap: "8px",
                }}
            >
                {images.map((_, i) => (
                    <div
                        key={i}
                        onClick={() => setIndex(i)}
                        style={{
                            width: "10px",
                            height: "10px",
                            background: i === index ? "#fff" : "#999",
                            borderRadius: "50%",
                            cursor: "pointer",
                        }}
                    />
                ))}
            </div>
        </div>
    );
}

export default ImageSlider;
