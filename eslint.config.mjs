interface Props {
  title: string;
  description: string;
}

export default function CategoryCard({ title, description }: Props) {
  return (
    <div className="bg-white p-6 rounded-xl border hover:shadow-md transition cursor-pointer">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );
}