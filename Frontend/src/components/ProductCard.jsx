export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-52 object-cover"
      />

      <div className="p-4">
        <h2 className="font-semibold text-lg">{product.name}</h2>

        <p className="text-gray-500">{product.category}</p>

        <p className="mt-2 text-blue-600 font-bold text-xl">
          ${product.price}
        </p>
      </div>
    </div>
  );
}