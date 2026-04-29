export function ContactInfo() {
  return (
    <section className="text-center border-t border-gray-200 pt-12" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="text-2xl font-semibold text-gray-900 sm:text-3xl">
        Get In Touch
      </h2>
      <div className="mt-8 space-y-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Business Address</h3>
            <p className="mt-1 text-gray-700">
              123 Craftsman Way<br />
              Woodworking District<br />
              Artisan City, AC 12345
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-900">Contact Information</h3>
            <div className="mt-1 space-y-1">
              <p className="text-gray-700">
                <span className="font-medium">Phone:</span>{' '}
                <a 
                  href="tel:+15551234567" 
                  className="text-blue-600 hover:text-blue-800 underline"
                  aria-label="Call Teak Store Co."
                >
                  (555) 123-4567
                </a>
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Email:</span>{' '}
                <a 
                  href="mailto:info@teakstore.com" 
                  className="text-blue-600 hover:text-blue-800 underline"
                  aria-label="Email Teak Store Co."
                >
                  info@teakstore.com
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-100">
          <p className="text-sm text-gray-500">
            Ready to discuss your custom teak sofa project? Contact us today for a consultation.
          </p>
        </div>
      </div>
    </section>
  )
}