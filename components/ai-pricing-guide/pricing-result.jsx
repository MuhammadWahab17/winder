export default function PricingResult({ data, next }) {
  const estimatedMin = data.area * 2500;
  const estimatedMax = data.area * 4500;

  const downloadPDF = () => {
    const content = `Estimated Cost: ${estimatedMin} - ${estimatedMax}`;
    const blob = new Blob([content], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pricing-estimate.pdf";
    a.click();
  };

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[#6c6f7a] mb-2">
          Step 4
        </p>
        <h2 className="text-3xl font-bold text-[#1a1d29]">Estimated Project Cost</h2>
        <p className="text-[#6c6f7a] mt-2">
          Here’s your personalized range based on the info you provided.
        </p>
      </div>

      <div className="bg-[#f9f7f2] border border-[#e0ddd6] px-5 sm:px-6 py-6 rounded-2xl text-[#1a1d29] space-y-3 mb-6 shadow-sm">
        <p className="text-lg font-semibold">
          Estimated Range: PKR {estimatedMin} – {estimatedMax}
        </p>
        <p className="text-[#4a4f63]"><b>Timeline:</b> {data.timeline || "—"}</p>
        <p className="text-[#4a4f63]"><b>Design Level:</b> {data.level || "—"}</p>
        <p className="text-[#4a4f63]">
          <b>Includes:</b> Design, Materials, Execution, Project Management
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <button
          onClick={downloadPDF}
          className="w-full sm:w-auto border border-[#d7d1c6] text-sm md:text-lg text-[#1a1d29] px-4 py-3 md:px-6 md:py-3 rounded-full bg-white"
        >
          Download PDF
        </button>

        <button
          onClick={next}
          className="w-full sm:w-auto bg-[#1a1d29] text-sm font-bold md:text-lg text-white px-2 py-2 md:px-6 md:py-3 rounded-full hover:opacity-90 transition"
        >
          Get Detailed Proposal →
        </button>
      </div>
    </div>
  );
}
