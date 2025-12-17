import ResizeableNavbar from "@/components/ResizeableNavbar";
import Footer from "@/components/Footer";
const layout = ({children}) => {
  return (
    <>
      <section className="mx-auto max-w-[3000]   bg-primary container">
        <div className="max-w-[2000] mx-auto">
            <ResizeableNavbar />
      <main className="max-w-[1800] container mx-auto">
        {children}
      </main>
      <Footer />
        </div>
        
      </section>
    </>
  )
}

export default layout