import { BusinessHeader } from '@/components/BusinessHeader'
import { BusinessInfo } from '@/components/BusinessInfo'
import { ContactInfo } from '@/components/ContactInfo'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <BusinessHeader />
          <BusinessInfo />
          <ContactInfo />
        </div>
      </div>
    </main>
  )
}