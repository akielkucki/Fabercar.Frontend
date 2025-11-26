import {Marquee} from "@/components/ui/marquee";
import {Testimonials as testimonials} from "@/lib/data";
import Image from "next/image";

const row1 = testimonials.slice(0, testimonials.length / 2);
const row2 = testimonials.slice(testimonials.length / 2);
// Two row split for perception of volume

export default function Testimonials() {

    return (
        <section className={"my-10"}>
            <h1 className="text-4xl font-bold text-center  px-16">What Our Customers Say</h1>
            <Marquee pauseOnHover={true}>
                {row1.map((testimonial, index) => (
                    <div key={index}
                         className="flex items-center gap-6 bg-white p-6 rounded-xl shadow-lg mx-4 lg:min-w-[400px] w-[300px]">
                        {testimonial.image.length > 0 && <Image
                            src={testimonial.image}
                            alt={`${testimonial.name}'s profile picture`}
                            className="w-16 h-16 rounded-full object-cover border-4 border-gray-100"
                            width={100}
                            height={100}
                        />}
                        <div>
                            <h3 className="font-bold text-xl mb-2">{testimonial.name}</h3>
                            <p className="text-gray-600 italic">&ldquo;{testimonial.text}&ldquo;</p>
                        </div>
                    </div>
                ))}
            </Marquee>
            <Marquee pauseOnHover={true} reverse={true}  >
                {row2.map((testimonial, index) => (
                    <div key={index}
                         className="flex items-center gap-6 bg-white p-6 rounded-xl shadow-lg mx-4 lg:min-w-[400px] w-[300px]">
                        {testimonial.image.length > 0 && <Image
                            src={testimonial.image}
                            alt={`${testimonial.name}'s profile picture`}
                            className="w-16 h-16 rounded-full object-cover border-4 border-gray-100"
                            width={100}
                            height={100}
                        />}
                        <div>
                            <h3 className="font-bold text-xl mb-2">{testimonial.name}</h3>
                            <p className="text-gray-600 italic">&ldquo;{testimonial.text}&ldquo;</p>
                        </div>
                    </div>
                ))}
            </Marquee>
            <div className="from-black pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r"></div>
            <div className="from-black pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l"></div>
        </section>
    )
}