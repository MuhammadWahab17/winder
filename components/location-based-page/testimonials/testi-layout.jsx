
import TestimonialsSlider from "@/components/location-based-page/testimonials/testi-slider";



export default function TestimonialsLayout({location}) {
  return (
    <main>
      <TestimonialsSlider location={location}/>
    </main>
  );
}
