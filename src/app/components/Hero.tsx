export function Hero() {
  return (
    <section className="relative h-[600px] bg-gray-100 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1620777888789-0ee95b57a277?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjBjbG90aGluZ3xlbnwxfHx8fDE3Njg3OTQwNzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="Fashion model"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-xl text-white">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            New Season
            <br />
            Arrivals
          </h2>
          <p className="text-lg md:text-xl text-gray-100">
            Discover the latest trends in fashion. Elevate your style with our exclusive collection.
          </p>
        </div>
      </div>
    </section>
  );
}
