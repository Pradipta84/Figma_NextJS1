import Card from '../card'

const CaseStudiesSection = () => (
  <section className="w-full py-20 bg-white">
    <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h3 className="text-brand-primary font-bold text-lg mb-2 uppercase tracking-wide">Lorem ipsum dolor sit amet</h3>
        <h1 className="text-4xl md:text-5xl font-bold text-brand-midnight mb-6 uppercase">LOREM IPSUM dolor sit</h1>
        <p className="text-neutral-600 text-lg leading-relaxed">
          Lorem ipsum dolor sit amet consectetur. Amet sodales sociis facilisis donec dui. Mi porttitor ut aliquam
          mattis maecenas eget integer in nam. Non nisl iaculis at felis aliquet. Hendrerit tellus at purus lectus.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-8">
          <Card frame20="/Frame-20@2x.png" className="w-full" />
          <Card frame20="/Frame-201@2x.png" className="w-full" />
        </div>
        <div className="flex flex-col gap-8">
          <Card frame20="/Frame-202@2x.png" className="w-full" />
          <Card frame20="/Frame-203@2x.png" className="w-full" />
        </div>
      </div>
    </div>
  </section>
)

export default CaseStudiesSection
