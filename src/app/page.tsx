import Image from 'next/image'

export default function Home() {
  return (
    <div>
      <section className="text-center my-10">
        <h2 className="text-4xl font-bold mb-4">Welcome to MyStore</h2>
        <p className="text-lg text-gray-600">
          Discover the best products at unbeatable prices.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="bg-white shadow-md rounded-lg overflow-hidden">
            <Image
              src={`https://picsum.photos/300/200?random=${item}`}
              width={300}
              height={200}
              alt={`Product ${item}`}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg">Product {item}</h3>
              <p className="text-gray-600 mt-2">$ {item * 10}</p>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
