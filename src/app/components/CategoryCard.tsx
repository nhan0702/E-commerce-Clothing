interface CategoryCardProps {
  title: string;
  image: string;
  itemCount: string;
  onClick?: () => void;
}

export function CategoryCard({ title, image, itemCount, onClick }: CategoryCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-lg cursor-pointer" onClick={onClick}>
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <h3 className="text-2xl font-bold mb-1">{title}</h3>
        <p className="text-sm text-gray-200">{itemCount}</p>
      </div>
    </div>
  );
}