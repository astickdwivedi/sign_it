import React from 'react';

const History: React.FC = () => {
  return (
    <section id="history" className="py-20 bg-stone-100 text-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">A Monument to Devotion</h2>
          <div className="w-24 h-1 bg-saffron-500 mx-auto rounded-full mb-6"></div>
          <p className="max-w-3xl mx-auto text-lg text-stone-600 leading-relaxed">
            The Kailasa temple (Cave 16) is one of the 34 Cave Temples and Monasteries known collectively as the Ellora Caves. It is a megalith carved out of one single rock, situated in the Sambhaji Nagar district of Maharashtra, India.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="order-2 md:order-1 space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-saffron-500">
              <h3 className="text-xl font-bold mb-2">Top-Down Excavation</h3>
              <p className="text-stone-600">
                Unlike typical construction, Kailasa was carved vertically from the top down. Architects had to visualize the entire complex structure before the first chisel struck the rock.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-stone-400">
              <h3 className="text-xl font-bold mb-2">Massive Scale</h3>
              <p className="text-stone-600">
                Approximately 400,000 tons of basalt rock were removed. It is estimated to cover an area twice the size of the Parthenon in Athens.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-stone-800">
              <h3 className="text-xl font-bold mb-2">The Patron</h3>
              <p className="text-stone-600">
                Commissioned by Rashtrakuta King Krishna I (r. 756–773 CE). The temple mimics Mount Kailash, the abode of Lord Shiva.
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2 h-96 relative rounded-xl overflow-hidden shadow-2xl group">
             <img 
              src="https://picsum.photos/800/800?random=1" 
              alt="Temple Carving Detail" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent flex items-end p-6">
              <span className="text-white font-serif italic">Intricate carvings preserved for centuries.</span>
            </div>
          </div>
        </div>

        {/* Timeline / Facts */}
        <div className="bg-stone-200 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl font-serif font-bold text-center mb-8">Architectural Marvels</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-stone-800 text-saffron-500 rounded-full flex items-center justify-center text-2xl font-bold mb-4">1</div>
                    <h4 className="font-bold text-lg mb-2">Dhvajastambhas</h4>
                    <p className="text-sm text-stone-600">Two massive monolithic pillars flank the entrance, originally 15 meters high.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-stone-800 text-saffron-500 rounded-full flex items-center justify-center text-2xl font-bold mb-4">2</div>
                    <h4 className="font-bold text-lg mb-2">The Elephant Freize</h4>
                    <p className="text-sm text-stone-600">The main temple plinth appears to be borne by a herd of life-sized elephants.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-stone-800 text-saffron-500 rounded-full flex items-center justify-center text-2xl font-bold mb-4">3</div>
                    <h4 className="font-bold text-lg mb-2">Ravana-anugraha</h4>
                    <p className="text-sm text-stone-600">A dynamic sculpture depicting Ravana attempting to lift Mount Kailash.</p>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default History;