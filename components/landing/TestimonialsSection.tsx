import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, CloudLightning, Sparkles, Castle, Clock, User } from 'lucide-react'
import Image from 'next/image'

const TESTIMONIALS = [
    {
        id: 1,
        icon: CloudLightning,
        text: "Purus maecenas quis elit eu, aliquet. Tellus porttitor ut sollicitudin sit non fringilla. Quam nunc volutpat senectus neque eget amet pharetra, euismod. Tempus, nunc, molestie imperdiet curabitur commodo euismod.",
        name: "Jane Cooper",
        role: "CEO, TechCorp",
        image: "/User-Thumb@2x.png"
    },
    {
        id: 2,
        icon: Sparkles,
        text: "Vehicula sit sit pharetra bibendum ut risus accumsan. Purus, in metus, enim, ipsum morbi euismod pellentesque. Mattis pharetra accumsan eget est mi enim, id. Sit quam tortor eu tellus non, in euismod integer.",
        name: "Ralph Edwards",
        role: "Product Designer",
        image: "/User-Thumb2@2x.png"
    },
    {
        id: 3,
        icon: Castle,
        text: "Viverra lacus suspendisse elit, adipiscing orci, non turpis etiam sapien. Viverra blandit sem neque pretium. Duis enim semper fermentum consequat aenean libero. Blandit porta leo condimentum dolor, nisi, aliquet ante laoreet.",
        name: "Courtney Henry",
        role: "Marketing Director",
        image: "/User-Thumb3@2x.png"
    },
    {
        id: 4,
        icon: Clock,
        text: "Hendrerit augue ut nec, senectus quis integer netus. Sagittis fusce rhoncus magnis habitant amet amet. Egestas amet habitasse amet risus tellus ornare. Hendrerit augue ut nec, senectus. Mauris egestas feugiat leo vitae praesent neque, et.",
        name: "Cameron Williamson",
        role: "Developer",
        image: "/User-Thumb4@2x.png"
    },
    {
        id: 5,
        icon: CloudLightning,
        text: "Purus maecenas quis elit eu, aliquet. Tellus porttitor ut sollicitudin sit non fringilla. Quam nunc volutpat senectus neque eget amet pharetra, euismod. Tempus, nunc, molestie imperdiet curabitur commodo euismod.",
        name: "Jane Cooper",
        role: "CEO, TechCorp",
        image: "/User-Thumb@2x.png"
    }
]

const TestimonialsSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [width, setWidth] = useState(0)
    const carousel = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (carousel.current) {
            setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth)
        }
    }, [])

    const slideLeft = () => {
        if (carousel.current) {
            const cardWidth = carousel.current.firstElementChild?.clientWidth || 350
            const gap = 32 // gap-8 is 32px
            const scrollAmount = cardWidth + gap
            const currentScroll = carousel.current.scrollLeft

            carousel.current.scrollTo({
                left: currentScroll - scrollAmount,
                behavior: 'smooth'
            })
        }
    }

    const slideRight = () => {
        if (carousel.current) {
            const cardWidth = carousel.current.firstElementChild?.clientWidth || 350
            const gap = 32 // gap-8 is 32px
            const scrollAmount = cardWidth + gap
            const currentScroll = carousel.current.scrollLeft

            carousel.current.scrollTo({
                left: currentScroll + scrollAmount,
                behavior: 'smooth'
            })
        }
    }

    return (
        <section className="w-full bg-brand-primary py-24 overflow-hidden relative">
            <div className="container mx-auto px-6 lg:px-20">

                {/* Carousel Container */}
                <div className="relative">
                    <div
                        ref={carousel}
                        className="flex gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-12"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {TESTIMONIALS.map((item, index) => (
                            <motion.div
                                key={item.id + index}
                                className="min-w-[350px] md:min-w-[400px] bg-white rounded-2xl p-8 flex flex-col justify-between snap-center shadow-xl"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div>
                                    <div className="w-12 h-12 mb-6 text-brand-primary">
                                        <item.icon size={48} strokeWidth={1} />
                                    </div>
                                    <p className="text-neutral-600 leading-relaxed mb-8">
                                        {item.text}
                                    </p>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full overflow-hidden bg-neutral-100 relative">
                                        {/* Fallback to icon if image fails or for demo */}
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            width={48}
                                            height={48}
                                            className="object-cover"
                                            onError={(e) => {
                                                // simple fallback logic if needed, but next/image handles src
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-brand-midnight">{item.name}</h4>
                                        {/* <p className="text-sm text-neutral-500">{item.role}</p> */}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex gap-4 mt-8 relative z-10">
                    <button
                        onClick={slideLeft}
                        className="w-14 h-14 rounded-full border-2 border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-brand-primary transition-all duration-300 cursor-pointer"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <button
                        onClick={slideRight}
                        className="w-14 h-14 rounded-full border-2 border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-brand-primary transition-all duration-300 cursor-pointer"
                    >
                        <ArrowRight size={24} />
                    </button>
                </div>

            </div>
        </section>
    )
}

export default TestimonialsSection
