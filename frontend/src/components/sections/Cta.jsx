import { Link } from "react-router-dom";
import { ArrowBtn } from "../UI/ArrowBtn"; // your existing component
import ImageSlider3D from "../UI/ImageSlider3D";
import { IkArrowButton } from "../UI/IkArrowButton";

const images = [
    "https://images.unsplash.com/photo-1540968221243-29f5d70540bf?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1596135187959-562c650d98bc?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1628944682084-831f35256163?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1590013330451-3946e83e0392?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1590421959604-741d0eec0a2e?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1572613000712-eadc57acbecd?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1570097192570-4b49a6736f9f?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1620789550663-2b10e0080354?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1617775623669-20bff4ffaa5c?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1548600916-dc8492f8e845?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1573824969595-a76d4365a2e6?w=800&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1633936929709-59991b5fdd72?w=800&auto=format&fit=crop&q=60",
];



// ─── CTASection ───────────────────────────────────────────────────────────────
const CTASection = () => (
    <>

        <section className="bg-bg-card pt-20 lg:pt-28 overflow-hidden">
            <div className="max-w-[1320px] mx-auto px-2 lg:px-0">

                <div className="flex flex-col gap-16">

                    {/* ── Center content ── */}
                    <div className="flex flex-col items-center text-center gap-6 px-0 lg:px-8">

                        <h2 className="text-text-primary text-4xl md:text-5xl font-medium tracking-tight">
                            Let's Build <br /> something meaningful
                        </h2>

                        <p className="text-text-muted text-lg leading-relaxed max-w-[600px]">
                            Check out our awesome projects that are sure to grab attention on Instagram!
                        </p>

                        <ArrowBtn
                            label="Book a call now"
                            onClick={() => { }}
                            btnBg="bg-secondary"
                            iconBg="bg-primary"
                            border="border-border-light"
                            iconColor="text-text-primary"
                            padding="px-2.5 py-2.5"
                            textColor="text-text-secondary font-medium"
                            hoverBtnBg="hover:bg-black"
                            hoverIconBg="group-hover:bg-secondary"
                            hoverIconColor="group-hover:text-text-dark"
                            hoverTextColor="group-hover:text-text-primary"
                        />

                        {/* <IkArrowButton label={"Book a call now"} color="black" arrowSide="right" /> */}
                    </div>

                    {/* ── Slider Section ── */}
                    {/* <div className="perspective-[1200px]">
                        <ImageSlider3D images={images} />
                    </div> */}

                    {/* <div className="w-full h-1 bg-zinc-700"></div> */}

                </div>
            </div>
        </section>
    </>
);

export default CTASection;