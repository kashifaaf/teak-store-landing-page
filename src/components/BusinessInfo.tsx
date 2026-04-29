export function BusinessInfo() {
  return (
    <section className="text-center" aria-labelledby="services-heading">
      <h2 id="services-heading" className="text-2xl font-semibold text-gray-900 sm:text-3xl">
        Our Services
      </h2>
      <p className="mt-6 text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
        We specialize in creating custom teak wood sofas tailored to your specific needs and space requirements. 
        Each piece is carefully handcrafted using premium teak wood, ensuring durability, beauty, and comfort 
        that will last for generations.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900">Custom Design</h3>
          <p className="mt-2 text-gray-600">
            Tailored to your exact specifications and space requirements
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900">Premium Teak</h3>
          <p className="mt-2 text-gray-600">
            Only the finest quality teak wood for lasting beauty and durability
          </p>
        </div>
        <div className="rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900">Expert Craftsmanship</h3>
          <p className="mt-2 text-gray-600">
            Professional woodworking with attention to every detail
          </p>
        </div>
      </div>
    </section>
  )
}