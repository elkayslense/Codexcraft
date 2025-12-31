export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"}}></div>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-6xl font-bold text-white mb-4 font-poppins">Photography Portfolio</h1>
          <p className="text-xl text-gray-300">Capturing moments, telling stories</p>
        </div>
      </section>

      {/* Galleries Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 font-poppins">Galleries</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Portrait Gallery */}
            <div className="group cursor-pointer">
              <div className="aspect-square bg-gray-800 rounded-lg overflow-hidden mb-4 transition-transform duration-300 group-hover:scale-105">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=387&q=80" alt="Portrait" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-semibold text-center font-poppins">Portraits</h3>
            </div>

            {/* Events Gallery */}
            <div className="group cursor-pointer">
              <div className="aspect-square bg-gray-800 rounded-lg overflow-hidden mb-4 transition-transform duration-300 group-hover:scale-105">
                <img src="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=387&q=80" alt="Events" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-semibold text-center font-poppins">Events</h3>
            </div>

            {/* Lifestyle Gallery */}
            <div className="group cursor-pointer">
              <div className="aspect-square bg-gray-800 rounded-lg overflow-hidden mb-4 transition-transform duration-300 group-hover:scale-105">
                <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=387&q=80" alt="Lifestyle" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-semibold text-center font-poppins">Lifestyle</h3>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}